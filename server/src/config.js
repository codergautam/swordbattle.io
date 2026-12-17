// Load environment variables from a .env file
require('dotenv').config();

const recaptchaSecretKey = process.env.RECAPTCHA_SECRET_KEY || '';
const captchaEnabled = process.env.NODE_ENV === 'production'
  || process.env.CAPTCHA_ENABLED === 'true'
  || !!recaptchaSecretKey;

if (captchaEnabled && !recaptchaSecretKey) {
  throw new Error('RECAPTCHA_SECRET_KEY is required when CAPTCHA is enabled');
}

// Export configuration object for the application
module.exports = {
  // Define the port to be used, default to 8000 if not specified in the environment
  port: process.env.SERVER_PORT || process.env.PORT || 8000,

  // Determine if SSL should be used based on the environment variable USE_SSL being set to 'TRUE'
  useSSL: process.env.USE_SSL === 'TRUE',

  // SSL certificate data, using empty strings as defaults if not provided in the environment
  sslData: {
    key: process.env.SSL_KEY || '',
    cert: process.env.SSL_CERT || '',
  },

  // Enable debugging
  debug: process.env.DEBUG === 'TRUE',

  // Secret key for the server, defaulting to 'server-secret' if not specified in the environment
  serverSecret: process.env.SERVER_SECRET || 'server-secret',

  // Moderation secret
  moderationSecret: process.env.MODERATION_SECRET || 'moderation-secret',

  // API endpoint URL, defaulting to 'http://localhost:8080' if not provided in the environment
  apiEndpoint: process.env.API_ENDPOINT || 'http://localhost:8080',

  // Recaptcha Secret key
  recaptchaSecretKey,
  captchaEnabled,
  recaptchaMinScore: 0.5,
  maxActivePlayersPerIP: 5,

  // Game configuration settings
  tickRate: 20,

  // Player settings
  player: {
    speed: 1000,
    radius: 100,
    maxHealth: 90,
    regeneration: 3,

    // Player's viewport configuration
    viewport: {
      width: 1500,
      height: 1500,
      zoom: 0.7,
      spectateZoom: 0.9,
    },
  },

  // Sword settings
  sword: {
    initialSwingDuration: 0.1,
    swingDurationIncrease: 1.15,
    maxSwingDuration: 3,
    damage: 9,
    knockback: 200,
  },

  // Game saving settings
  saveGame: {
    playtime: 30, // in minutes
    coins: 20000,
    kills: 50,
  },

  // World settings
  world: {
    worldHeight: 30000,
    worldWidth: 30000,
  }
};
