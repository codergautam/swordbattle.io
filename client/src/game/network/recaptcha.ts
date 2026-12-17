import { config } from '../../config';

type RecaptchaClient = {
  ready: (callback: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: RecaptchaClient;
  }
}

let scriptPromise: Promise<void> | null = null;

function loadRecaptcha(): Promise<void> {
  if (window.grecaptcha) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  if (!config.recaptchaSiteKey) {
    return Promise.reject(new Error('The reCAPTCHA site key is not configured'));
  }

  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(config.recaptchaSiteKey)}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not load reCAPTCHA'));
    document.head.appendChild(script);
  }).catch((error) => {
    scriptPromise = null;
    throw error;
  });

  return scriptPromise;
}

export async function getRecaptchaToken(action: string): Promise<string> {
  await loadRecaptcha();
  const recaptcha = window.grecaptcha;
  if (!recaptcha) throw new Error('reCAPTCHA did not initialize');

  await new Promise<void>((resolve) => recaptcha.ready(resolve));
  const token = await recaptcha.execute(config.recaptchaSiteKey, { action });
  if (!token) throw new Error('reCAPTCHA returned an empty token');
  return token;
}
