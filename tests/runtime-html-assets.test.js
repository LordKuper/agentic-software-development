'use strict';

const { assert, fs, path, REPO_ROOT, execFileAsync, mkTempDir, spawnSync, test, writeFile } = require('./lib.js');

const PROJECT_ASSETS = 'docs/ux/html-assets';
const SPRINT = '.asd/sprints/999-html-fixture';
const SPRINT_ASSETS = 'design/mockups/html-assets';
const SNAPSHOT_FILES = ['tokens.css', 'styles.css', 'tokens.sha256'];
const COLOR = '#112233';
const UPDATED_COLOR = '#445566';
const APPROVED_COLOR = '#778899';
const design = (color) => `---\ncolors:\n  accent: "${color}"\n  linked: "{colors.accent}"\n---\n`;
const TYPOGRAPHY_STYLE = 'typography.sm.label-md';
const TYPOGRAPHY_FIELDS = {
  fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: '600', lineHeight: '1.4',
  letterSpacing: '0.02em', fontFeature: "'ss01' 1", fontVariation: "'wght' 600",
};
const COMPOSITE_DESIGN = design(COLOR).replace(/---\n$/, [
  'components:', '  button:', `    typography: "{${TYPOGRAPHY_STYLE}}"`, 'typography:', '  sm:', '    label-md:',
  ...Object.entries(TYPOGRAPHY_FIELDS).map(([field, value]) => `      ${field}: "${value}"`), '---', '',
].join('\n'));
const link = (key, href = `${key}.css`) => `<link rel="stylesheet" href="${href}" data-asd-asset="${key}">`;
const links = ['tokens', 'styles'].map((key) => link(key)).join('\n');
const page = (head = links, body = '<p>Document.</p>') => `<!doctype html><html><head>${head}</head><body>${body}</body></html>\n`;
const legacyStyles = '<style>p { color: red; }</style>';

function fixture() {
  const root = mkTempDir();
  const runtime = path.join(root, '.asd', 'runtime.js');
  for (const relative of [
    '.asd/runtime.js',
    '.asd/skills/asd-design-system/html-assets.js',
    '.asd/templates/t_html-tokens.css',
    '.asd/templates/t_html-styles.css',
  ]) {
    writeFile(root, relative, fs.readFileSync(path.join(REPO_ROOT, relative), 'utf8'));
  }
  const run = (mode, options = {}, preload) => {
    const flags = Object.entries(options).flatMap(([name, value]) => [`--${name}`, value]);
    return spawnSync(process.execPath, [...(preload ? ['--require', preload] : []), runtime, 'html-assets', '--mode', mode, ...flags], { cwd: root, encoding: 'utf8', timeout: 10000 });
  };
  const success = (mode, options) => {
    const result = run(mode, options);
    assert.strictEqual(result.status, 0, `${mode} ${JSON.stringify(options)}: ${result.stderr || result.error}`);
    return JSON.parse(result.stdout);
  };
  const failure = (mode, options, diagnostic, preload) => {
    const result = run(mode, options, preload);
    assert.strictEqual(result.status, 2, `${mode} ${JSON.stringify(options)} must reject ${diagnostic}, got ${result.stdout || result.error}`);
    assert.match(result.stderr, diagnostic);
    return result.stderr;
  };
  const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
  const write = (relative, content) => writeFile(root, relative, content);
  const readPair = (dir) => ['tokens', 'styles'].map((name) => read(`${dir}/${name}.css`));
  return { root, run, success, failure, read, write, readPair };
}

/** Every digest write leaves partial bytes, including any attempted write to restore it. */
function interruptDigestWrite() {
  const fs = require('node:fs');
  const path = require('node:path');
  const write = fs.writeFileSync;
  fs.writeFileSync = function (file, ...args) {
    if (path.basename(file) !== 'tokens.sha256') return write(file, ...args);
    write(file, 'partial digest');
    throw Object.assign(new Error('EBUSY: interrupted digest write'), { code: 'EBUSY' });
  };
}

for (const refresh of [true, false]) {
  test(`sprint-043 AC-1/AC-4: html-assets recovers a failed snapshot ${refresh ? 'refresh' : 'creation'}`, () => {
    const { root, success, failure, read, write } = fixture();
    const assets = path.join(root, SPRINT, SPRINT_ASSETS);
    const files = SNAPSHOT_FILES.map((name) => path.join(assets, name));
    const readSnapshot = () => files.map((file) => fs.readFileSync(file));
    const sprint = { sprint: SPRINT };
    const html = `${SPRINT}/retrospective.html`;
    const approved = { ...sprint, design: 'approved-design.md' };
    write(html, page());
    write(approved.design, design(APPROVED_COLOR));
    const preload = path.join(root, 'interrupt-digest.cjs');
    write('interrupt-digest.cjs', `(${interruptDigestWrite.toString()})();\n`);

    let before;
    if (refresh) {
      success('prepare', sprint);
      success('bind', { ...sprint, html });
      before = readSnapshot();
    }
    failure('prepare', approved, /EBUSY: interrupted digest write/, preload);
    if (refresh) {
      assert.deepStrictEqual(readSnapshot(), before, 'interrupted refresh restores all three files byte for byte');
      assert.strictEqual(success('check', sprint).checked, 1);
    } else {
      assert.deepStrictEqual(files.filter((file) => fs.existsSync(file)), [], 'interrupted creation leaves no partial asset files');
    }

    success('prepare', approved);
    if (!refresh) success('bind', { ...sprint, html });
    assert.strictEqual(success('check', sprint).checked, 1);
    assert.ok(read(`${SPRINT}/${SPRINT_ASSETS}/tokens.css`).includes(APPROVED_COLOR));
  });
}

/** Refuse digest publication after both CSS files changed, and optionally refuse token rollback. */
function interruptDigestRename(assets, failRollback) {
  const assert = require('node:assert/strict');
  const fs = require('node:fs');
  const path = require('node:path');
  const rename = fs.renameSync;
  const priorCss = ['tokens.css', 'styles.css'].map((name) => {
    const file = path.join(assets, name);
    return [file, fs.readFileSync(file)];
  });
  let publicationFailed = false;
  fs.renameSync = function (source, target) {
    if (path.basename(target) === 'tokens.sha256') {
      for (const [file, previous] of priorCss) assert.notDeepStrictEqual(fs.readFileSync(file), previous);
      publicationFailed = true;
      throw Object.assign(new Error('EBUSY: interrupted digest publication'), { code: 'EBUSY' });
    }
    if (publicationFailed && failRollback && path.basename(target) === 'tokens.css') {
      throw Object.assign(new Error('EBUSY: interrupted token rollback'), { code: 'EBUSY' });
    }
    return rename(source, target);
  };
}

for (const failRollback of [false, true]) {
  test(`sprint-043 AC-1/AC-4: html-assets ${failRollback ? 'preserves recovery files when rollback fails' : 'restores a snapshot after failed digest publication'}`, () => {
    const { root, success, failure, read, write } = fixture();
    const assets = path.join(root, SPRINT, SPRINT_ASSETS);
    const files = SNAPSHOT_FILES.map((name) => path.join(assets, name));
    const readSnapshot = () => files.map((file) => fs.readFileSync(file));
    const sprint = { sprint: SPRINT };
    const html = `${SPRINT}/retrospective.html`;
    const approved = { ...sprint, design: 'approved-design.md' };
    write(html, page());
    write(approved.design, design(APPROVED_COLOR));
    success('prepare', sprint);
    success('bind', { ...sprint, html });
    const before = readSnapshot();
    const preload = path.join(root, 'interrupt-digest-rename.cjs');
    write('interrupt-digest-rename.cjs', `(${interruptDigestRename.toString()})(${JSON.stringify(assets)}, ${failRollback});\n`);

    const error = failure('prepare', approved, /EBUSY: interrupted digest publication/, preload);
    if (failRollback) {
      assert.match(error, /tokens\.css: EBUSY: interrupted token rollback/);
      const retained = /Recovery files remain in ([^\r\n]+):\r?\n/.exec(error)?.[1];
      assert.strictEqual(path.dirname(retained ?? ''), assets, 'the reported recovery path is in the snapshot directory');
      const previousTokens = fs.readdirSync(retained).map((name) => path.join(retained, name)).find((file) => fs.readFileSync(file).equals(before[0]));
      assert.ok(previousTokens, 'recovery directory retains the original token bytes');
      assert.deepStrictEqual(readSnapshot().slice(1), before.slice(1));
      fs.renameSync(previousTokens, files[0]);
    }
    assert.deepStrictEqual(readSnapshot(), before);
    assert.strictEqual(success('check', sprint).checked, 1);
    success('prepare', approved);
    assert.strictEqual(success('check', sprint).checked, 1);
    assert.ok(read(`${SPRINT}/${SPRINT_ASSETS}/tokens.css`).includes(APPROVED_COLOR));
  });
}

test('sprint-043 AC-1/AC-2/AC-3: html-assets keeps a sprint snapshot independent and rebinds promoted pages to one live pair', () => {
  const { root, success, failure, read, write, readPair } = fixture();
  const retro = `${SPRINT}/retrospective.html`;
  write(retro, page());
  success('prepare', { sprint: SPRINT });
  success('bind', { sprint: SPRINT, html: retro });
  assert.strictEqual(success('check', { sprint: SPRINT }).checked, 1);
  const sprintCss = `${SPRINT}/${SPRINT_ASSETS}`;
  const defaultTokens = readPair(sprintCss)[0];
  assert.match(defaultTokens, /--fg:/);

  write('docs/ux/DESIGN.md', design(COLOR));
  success('prepare');
  assert.match(readPair(PROJECT_ASSETS)[0], /--colors-linked: var\(--colors-accent\)/);
  assert.strictEqual(readPair(sprintCss)[0], defaultTokens);
  write('approved-design.md', design(APPROVED_COLOR));
  success('prepare', { sprint: SPRINT, design: 'approved-design.md' });
  const snapshot = readPair(sprintCss);
  assert.ok(snapshot[0].includes(APPROVED_COLOR));

  const mockup = `${SPRINT}/design/mockups/nested/page.html`;
  write(mockup, page());
  success('bind', { sprint: SPRINT, html: mockup });
  assert.ok(read(mockup).includes('href="../html-assets/tokens.css"'));
  write(`${sprintCss}/tokens.css`, `${snapshot[0]}\n:root { --colors-unapproved: red; }\n`);
  write(`${sprintCss}/styles.css`, `${snapshot[1]}\np { color: var(--colors-unapproved); }\n`);
  assert.ok(failure('check', { sprint: SPRINT }, /tokens differ from the prepared snapshot/).includes('tokens.css'));
  write(`${sprintCss}/tokens.css`, snapshot[0]);
  write(`${sprintCss}/styles.css`, snapshot[1]);
  write('docs/ux/DESIGN.md', design(UPDATED_COLOR));
  success('prepare');
  success('prepare', { sprint: SPRINT });
  assert.deepStrictEqual(readPair(sprintCss), snapshot);
  assert.ok(readPair(PROJECT_ASSETS)[0].includes(UPDATED_COLOR));

  const promoted = 'docs/ux/mockups/group/page.html';
  const second = 'docs/product/concept.html';
  for (const target of [promoted, second]) {
    write(target, read(mockup));
    failure('check', { html: target }, /stylesheet must link to/);
    success('bind', { html: target });
  }
  assert.strictEqual(success('check').checked, 2);
  assert.ok(read(promoted).includes('href="../../html-assets/tokens.css"'));
  assert.ok(read(second).includes('href="../ux/html-assets/tokens.css"'));

  const storedHtml = read(retro);
  const archived = SPRINT.replace('/999-', '/archived/999-');
  fs.mkdirSync(path.dirname(path.join(root, archived)), { recursive: true });
  fs.renameSync(path.join(root, SPRINT), path.join(root, archived));
  assert.strictEqual(success('check', { sprint: archived }).checked, 2);
  assert.deepStrictEqual(readPair(`${archived}/${SPRINT_ASSETS}`), snapshot);
  assert.strictEqual(read(`${archived}/retrospective.html`), storedHtml);
  failure('prepare', { sprint: archived }, /archived snapshots are read-only/);
});

test('sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions', async () => {
  const { root, success, failure, read, write } = fixture();
  const html = 'docs/local-preview.html';
  const tokenFile = `${PROJECT_ASSETS}/tokens.css`;
  const styleFile = `${PROJECT_ASSETS}/styles.css`;
  success('prepare');
  write(html, page(`${links}<!-- <style>example</style> -->`, '<p title="Quoted > character">Preview</p><svg viewBox="0 0 1 1"><path d="M0 0 L1 1"/></svg>'));
  success('bind', { html });
  const valid = read(html);
  assert.strictEqual(success('check', { html }).checked, 1);
  const invalidPages = [
    [page(link('tokens')), /exactly one tokens link followed by one styles link/],
    [page(`${links}${link('styles')}`), /exactly one tokens link followed by one styles link/],
    [valid.replace(/<head>([\s\S]*?)<\/head>/, '<head><noscript>$1</noscript></head>'), /stylesheet link must be active in the document head/],
    [valid.replace(/<head>([\s\S]*?)<\/head>/, '<head><template>$1</template></head>'), /stylesheet link must be active in the document head/],
    [valid.replace('ux/html-assets/tokens.css', 'https://example.invalid/tokens.css'), /tokens stylesheet must link to/],
    [valid.replace('</head>', `${legacyStyles}</head>`), /<style> is outside/],
    [valid.replace('<p ', '<p style="color: red" '), /inline presentation attribute style/],
    [valid.replace('<p ', '<p align="center" '), /inline presentation attribute align/],
    [valid.replace('<path ', '<path display="none" '), /inline presentation attribute display/],
  ];
  // Each CLI check reads a distinct page and the same unchanged shared stylesheets.
  const runtime = path.join(root, '.asd', 'runtime.js');
  const results = await Promise.all(invalidPages.map(async ([source, diagnostic], index) => {
    const invalidHtml = `docs/local-preview-invalid-${index}.html`;
    write(invalidHtml, source);
    const result = await execFileAsync(process.execPath, [runtime, 'html-assets', '--mode', 'check', '--html', invalidHtml], { cwd: root, encoding: 'utf8', timeout: 10000 }).catch((error) => error);
    return { invalidHtml, diagnostic, result };
  }));
  for (const { invalidHtml, diagnostic, result } of results) {
    assert.strictEqual(result.code, 2, `${invalidHtml} must reject ${diagnostic}`);
    assert.match(result.stderr, diagnostic);
    assert.ok(result.stderr.includes(path.basename(invalidHtml)));
    fs.unlinkSync(path.join(root, invalidHtml));
  }

  const styles = read(styleFile);
  const tokens = read(tokenFile);
  fs.renameSync(path.join(root, tokenFile), path.join(root, `${tokenFile}.saved`));
  assert.ok(failure('check', {}, /expected a regular asset file/).includes('tokens.css'));
  fs.renameSync(path.join(root, `${tokenFile}.saved`), path.join(root, tokenFile));
  for (const [rule, diagnostic] of [
    ['p { color: var(--fg, var(--missing)); }', /undefined token --missing/],
    ['p { --fg: red; }', /--fg must be defined in the shared token stylesheet/],
    ['.preview { --fg: { color: red; }; }', /--fg must be defined in the shared token stylesheet/],
    ['@import "another.css";', /@import is outside/],
  ]) {
    write(styleFile, `${styles}\n${rule}\n`);
    assert.ok(failure('check', {}, diagnostic).includes('styles.css'));
  }
  write(styleFile, styles);
  write(tokenFile, tokens.replace(':root {', ': root {'));
  assert.ok(failure('check', {}, /must be defined on :root at offset/).includes('tokens.css'));
  write(tokenFile, `${tokens}\n:root { --cycle: var(--cycle); }\n`);
  failure('check', {}, /cyclic token --cycle/);
  write(tokenFile, tokens);
  write('docs/ux/DESIGN.md', design(COLOR));
  failure('check', {}, /shared asset is out of date/);
  success('prepare');
  write('docs/ux/DESIGN.md', '---\ncolors:\n  a-b: red\n  a:\n    b: blue\n---\n');
  failure('prepare', {}, /duplicate definition of --colors-a-b/);
});

test('sprint-044 AC-3: html-assets publishes grouped component typography aliases in project and sprint assets', () => {
  const { success, read, write } = fixture();
  write('docs/ux/DESIGN.md', COMPOSITE_DESIGN);
  success('prepare');
  const stylesPath = `${PROJECT_ASSETS}/styles.css`;
  const rule = '.button { font-size: var(--components-button-typography-fontSize); color: var(--colors-linked); }';
  write(stylesPath, `${read(stylesPath)}\n${rule}\n`);
  for (const [options, dir, html] of [
    [{}, PROJECT_ASSETS, 'docs/ux/mockup.html'],
    [{ sprint: SPRINT }, `${SPRINT}/${SPRINT_ASSETS}`, `${SPRINT}/design/mockups/mockup.html`],
  ]) {
    write(html, page(links, '<button class="button">Continue</button>'));
    success('prepare', options);
    assert.strictEqual(success('bind', { ...options, html }).checked, 1);
    assert.strictEqual(success('check', { ...options, html }).checked, 1);
    const tokens = read(`${dir}/tokens.css`);
    for (const [field, value] of Object.entries(TYPOGRAPHY_FIELDS)) {
      assert.ok(tokens.includes(`--typography-sm-label-md-${field}: ${value};`), field);
      assert.ok(tokens.includes(`--components-button-typography-${field}: var(--typography-sm-label-md-${field});`), field);
    }
    assert.ok(tokens.includes('--colors-linked: var(--colors-accent);'));
    assert.ok(read(`${dir}/styles.css`).includes(rule));
  }
});

test('sprint-044 AC-4: html-assets rejects invalid composite typography aliases before publishing assets', () => {
  const { root, success, failure, write } = fixture();
  const projectDesign = 'docs/ux/DESIGN.md';
  write(projectDesign, design(COLOR));
  success('prepare');
  success('prepare', { sprint: SPRINT });
  const readAssets = () => [
    ...SNAPSHOT_FILES.slice(0, 2).map((file) => `${PROJECT_ASSETS}/${file}`),
    ...SNAPSHOT_FILES.map((file) => `${SPRINT}/${SPRINT_ASSETS}/${file}`),
  ].map((file) => fs.readFileSync(path.join(root, file)));
  const priorAssets = readAssets();
  const badTarget = (target) => COMPOSITE_DESIGN.replace(`{${TYPOGRAPHY_STYLE}}`, `{${target}}`);
  const typographyDiagnostic = /components\.button\.typography must reference a named typography style/;
  for (const [input, diagnostic, target] of [
    [badTarget('colors.accent'), typographyDiagnostic, 'colors.accent'],
    [badTarget('typography.sm'), typographyDiagnostic, 'typography.sm'],
    [badTarget('typography.absent'), typographyDiagnostic, 'typography.absent'],
    [COMPOSITE_DESIGN.replace('"14px"', '"{components.button.typography.fontSize}"'), /cyclic token --/],
    [COMPOSITE_DESIGN.replace('\ntypography:', '\n  button-typography:\n    fontSize: 12px\ntypography:'), /duplicate definition of --components-button-typography-fontSize/],
  ]) {
    for (const [designPath, options] of [[projectDesign, {}], ['approved-design.md', { sprint: SPRINT, design: 'approved-design.md' }]]) {
      write(designPath, input);
      const error = failure('prepare', options, diagnostic);
      if (target) {
        assert.ok(error.includes(`${path.basename(designPath)}:7:`), error);
        assert.ok(error.includes(`{${target}}`), error);
      }
      assert.deepStrictEqual(readAssets(), priorAssets);
    }
  }
});

test('sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source', () => {
  const { success, failure, read, write } = fixture();
  const legacy = 'docs/legacy.html';
  const provider = 'docs/ux/mockups/source.dc.html';
  const migrated = 'docs/updated.html';
  const legacySource = page(legacyStyles, `<!-- ${link('tokens')} --><p>Legacy content.</p>`);
  success('prepare');
  write(legacy, legacySource);
  write(provider, page(`${links}${legacyStyles}`));
  write(migrated, page(links, '<p>Legacy content.</p>'));
  success('bind', { html: migrated });
  assert.strictEqual(success('check').checked, 1);
  assert.strictEqual(read(legacy), legacySource);
  failure('check', { html: provider }, /expected an authored HTML file/);
  write(migrated, read(migrated).replace('<head>', `<head>${legacyStyles}`));
  assert.ok(failure('check', {}, /<style> is outside/).includes('updated.html'));
});
