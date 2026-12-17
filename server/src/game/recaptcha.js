const verificationUrl = 'https://www.google.com/recaptcha/api/siteverify';

async function verifyRecaptcha(token, action, { secretKey, minScore, fetchImpl = fetch }) {
  if (!token || !secretKey) return false;

  const body = new URLSearchParams({ secret: secretKey, response: token });
  const response = await fetchImpl(verificationUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`reCAPTCHA verification failed with status ${response.status}`);
  }

  const result = await response.json();
  return result.success === true
    && result.action === action
    && Number.isFinite(result.score)
    && result.score >= minScore;
}

module.exports = { verifyRecaptcha };
