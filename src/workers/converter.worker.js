import { convert } from '../lib/converters/index.js';

self.onmessage = ({ data }) => {
  try {
    self.postMessage({ id: data.id, result: convert(data.source, data.from, data.to) });
  } catch (error) {
    self.postMessage({ id: data.id, error: error.message });
  }
};
