interface Config {
  basename: string;
  isDev: boolean;
  serverDev: string;
  serverEU: string;
  serverUS: string;
  serverUSBackup: string;
  apiEndpoint: string;
  apiEndpointBackup: string | undefined;
  viewportSize: number;
  cursorUrl?: string;
  captchaEnabled: boolean;
  recaptchaSiteKey: string;
}

export const config: Config = {
  basename: process.env.REACT_APP_BASENAME || '',
  isDev: process.env.NODE_ENV === 'development',
  serverDev: process.env.REACT_APP_ENDPOINT_DEV || (window.location.hostname.includes('replit.dev') ? (window.location.hostname + ":8008") : (window.location.hostname + ":8000")),
  serverEU: process.env.REACT_APP_ENDPOINT_EU || '',
  serverUS: process.env.REACT_APP_ENDPOINT_US || '',
  serverUSBackup: process.env.REACT_APP_ENDPOINT_US_BACKUP || '',
  apiEndpoint: process.env.REACT_APP_API || 'localhost:8080',
  apiEndpointBackup: process.env.REACT_APP_API_BACKUP,
  viewportSize: 1400,
  cursorUrl: "cursor: url(/assets/img/cursor.cur) 20 20, crosshair;",
  captchaEnabled: process.env.REACT_APP_CAPTCHA_ENABLED === 'true' || !!process.env.REACT_APP_RECAPTCHA_SITE_KEY,
  recaptchaSiteKey: process.env.REACT_APP_RECAPTCHA_SITE_KEY || ''
};
