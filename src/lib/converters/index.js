import json from './json.js';
import yaml from './yaml.js';
import xml from './xml.js';
import toml from './toml.js';
import jsonl from './jsonl.js';
import csv from './csv.js';
import toon from './toon.js';

export const converters = {
  json,
  yaml,
  xml,
  toml,
  jsonl,
  csv,
  toon,
};

export const convert = (input, from, to) => {
  try {
    const data = converters[from].parse(input);
    return converters[to].stringify(data);
  } catch (error) {
    throw new Error(`Conversion failed from ${from} to ${to}: ${error.message}`);
  }
};
