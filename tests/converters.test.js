import assert from 'node:assert/strict';
import test from 'node:test';
import { convert } from '../src/lib/converters/index.js';

test('converts JSON to YAML', () => {
  const result = convert('{"name":"DataConvert","active":true}', 'json', 'yaml');
  assert.match(result, /name: DataConvert/);
  assert.match(result, /active: true/);
});

test('converts CSV to JSON', () => {
  const result = convert('name,score\nAda,10', 'csv', 'json');
  assert.deepEqual(JSON.parse(result), [{ name: 'Ada', score: 10 }]);
});

test('reports invalid input with source and target formats', () => {
  assert.throws(
    () => convert('{invalid', 'json', 'yaml'),
    /Conversion failed from json to yaml/
  );
});
