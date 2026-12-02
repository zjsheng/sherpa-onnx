const assert = require('assert');
const {once} = require('events');
const {isMainThread, Worker} = require('worker_threads');

async function testBinding() {
  // Loading on the main thread first would keep the addon alive across workers.
  for (let i = 0; i < 2; ++i) {
    const worker = new Worker(__filename);
    const [code] = await once(worker, 'exit');
    assert.strictEqual(code, 0);
  }

  const sherpa_onnx = require('../lib/sherpa-onnx.js');
  console.log(sherpa_onnx);
  console.log('Tests passed- everything looks OK!');
}

if (isMainThread) {
  testBinding().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
} else {
  require('../lib/sherpa-onnx.js');
}
