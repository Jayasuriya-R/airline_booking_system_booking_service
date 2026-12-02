const app = require('./app');
const { serverConfig, logger } = require('./config');
const db = require('./models');
const scheduleCron = require('./utils/cron/cron-jobs');
const {connectQueue} = require('./utils/queue');
const { connectRedis } = require('./utils/redis/redisClient');

async function start() {
  try {
    await db.sequelize.authenticate();
    logger.info('Database connection established');
  } catch (error) {
    logger.error(`Unable to connect to the database: ${error.message}`);
    process.exit(1);
  }


  app.listen(serverConfig.PORT, async() => {
    logger.info(`App started on port: ${serverConfig.PORT}`);
    scheduleCron();
    connectQueue();
    await connectRedis()
  });
}

start();
