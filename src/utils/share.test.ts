import test from 'node:test';
import assert from 'node:assert/strict';
import { shareContent } from './share';

test('shareContent falls back or handles server environment safely', async () => {
  const result = await shareContent({
    title: 'RR Tech Labs',
    text: 'Precision Software & 3D WebGL Studio',
    url: 'https://ais-pre-dbg56yg2wf2jcqo7crpy4h-609636405513.asia-northeast1.run.app',
  });
  // In Node test environment without navigator.share / clipboard, it returns success: false or handles gracefully
  assert.equal(typeof result.success, 'boolean');
  assert.equal(typeof result.method, 'string');
});
