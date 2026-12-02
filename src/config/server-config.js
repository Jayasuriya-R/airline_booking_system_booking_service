const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  SEARCH_SERVICE:process.env.SEARCH_SERVICE || 'http://localhost:3000',
  JWT_SECRET: process.env.JWT_SECRET || 'your_secret_key',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '15m',
  MESSAGE_QUEUE_URL: process.env.MESSAGE_QUEUE_URL || '',
  MESSAGE_QUEUE_NAME: process.env.MESSAGE_QUEUE_NAME || '',
  REDIS_HOST : process.env.REDIS_HOST,
    REDIS_PORT : process.env.REDIS_PORT,
    REDIS_USERNAME : process.env.REDIS_USERNAME,
    REDIS_PASSWORD : process.env.REDIS_PASSWORD
};
