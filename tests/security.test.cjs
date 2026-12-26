'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validatePortfolio, csvSafe } = require('../security.js');
const project = {id:'P1',name:'Demo',portfolio:'Airport',dependency:'',budget:10,actual:2,progress:20,start:0,duration:12,risk:2,gate:1,ready:30};
test('accepts valid portfolio', () => assert.deepEqual(validatePortfolio([project]), [project]));
test('rejects duplicate and unsafe IDs', () => {
  assert.throws(() => validatePortfolio([project,project]));
  assert.throws(() => validatePortfolio([{...project,id:'<script>'}]));
});
test('rejects invalid numeric fields and schedule', () => {
  for (const patch of [{progress:101},{budget:NaN},{actual:-1},{start:23,duration:2},{gate:1.5}]) {
    assert.throws(() => validatePortfolio([{...project,...patch}]));
  }
});
test('escapes CSV formulas and quotes', () => {
  for (const value of ['=1+1',' +1','@SUM(A1)','-1','\t=1']) assert.ok(csvSafe(value).startsWith("\"'"));
  assert.equal(csvSafe('a"b'), '"a""b"');
});

test('rejects malformed portfolio containers and text fields', () => {
  for (const value of [null, {}, 'invalid', Array(5001).fill(project)]) assert.throws(() => validatePortfolio(value));
  for (const patch of [{name:'   '},{portfolio:''},{dependency:null},{name:'x'.repeat(251)}]) assert.throws(() => validatePortfolio([{...project,...patch}]));
});

test('accepts empty portfolios and boundary values', () => {
  assert.deepEqual(validatePortfolio([]), []);
  const boundary = {...project,start:23,duration:1,progress:100,ready:100,gate:4,risk:5};
  assert.deepEqual(validatePortfolio([boundary]), [boundary]);
});

test('rejects non-record projects even with valid fields', () => {
  assert.throws(() => validatePortfolio([Object.assign([], project)]));
  assert.throws(() => validatePortfolio([Object.assign(function () {}, project)]));
  assert.throws(() => validatePortfolio([null]));
});

test('escapes fullwidth CSV formula prefixes and control characters', () => {
  for (const value of ['＝1','＋1','＠SUM(A1)','－1','  ＝1','\uFEFF＋1','\tplain','\rplain','\nplain']) {
    assert.equal(csvSafe(value), '"\'' + value + '"');
  }
  assert.equal(csvSafe('Airport ＝ Phase 1'), '"Airport ＝ Phase 1"');
});

test('escapes CSV control characters after whitespace', () => {
  for (const value of ['  \tplain',' \rplain','\uFEFF\nplain']) {
    assert.equal(csvSafe(value), '"\'' + value + '"');
  }
  assert.equal(csvSafe('  Airport'), '"  Airport"');
});
