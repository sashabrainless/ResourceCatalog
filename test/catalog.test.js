import test from 'node:test';
import assert from 'node:assert/strict';
import { resources, filterResources } from '../src/catalog.js';

test('empty query returns all resources', () => {
  assert.equal(filterResources(resources, '').length, 99);
});

test('search ignores case and spaces', () => {
  assert.equal(filterResources(resources, ' GIT ')[0].title, 'Git');
});

test('unknown query returns no results', () => {
  assert.deepEqual(filterResources(resources, 'xyz'), []);
});
