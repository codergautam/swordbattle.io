const assert = require('node:assert/strict');
const test = require('node:test');
const { verifyRecaptcha } = require('./recaptcha');

test('sends verification credentials in the POST body and accepts matching action and score', async () => {
  let request;
  const result = await verifyRecaptcha('captcha-token', 'play', {
    secretKey: 'secret-key',
    minScore: 0.5,
    fetchImpl: async (url, options) => {
      request = { url, options };
      return {
        ok: true,
        json: async () => ({ success: true, action: 'play', score: 0.8 }),
      };
    },
  });

  assert.equal(result, true);
  assert.equal(request.options.method, 'POST');
  assert.equal(request.url.includes('secret-key'), false);
  assert.equal(new URLSearchParams(request.options.body).get('secret'), 'secret-key');
});

test('rejects failed, low-score, and wrong-action responses', async () => {
  const responses = [
    { success: false, action: 'play', score: 0.9 },
    { success: true, action: 'play', score: 0.4 },
    { success: true, action: 'spectate', score: 0.9 },
  ];

  for (const body of responses) {
    assert.equal(await verifyRecaptcha('token', 'play', {
      secretKey: 'secret',
      minScore: 0.5,
      fetchImpl: async () => ({ ok: true, json: async () => body }),
    }), false);
  }
});

test('surfaces verification service errors', async () => {
  await assert.rejects(
    verifyRecaptcha('token', 'play', {
      secretKey: 'secret',
      minScore: 0.5,
      fetchImpl: async () => ({ ok: false, status: 503 }),
    }),
    /status 503/,
  );
});
