'use strict';

const assert = require('node:assert/strict');
const timers = require('node:timers/promises');

timers.setTimeout = (milliseconds) => {
  assert.equal(milliseconds, 1000);
  return timers.setImmediate();
};
