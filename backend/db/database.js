const { join } = require('node:path');
const { Sequelize } = require('sequelize');

let database;
let connection;

async function connectDatabase() {
  if (!connection) {
    process.loadEnvFile(join(__dirname, '..', '.env'));
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      throw new Error('DATABASE_URL is required to connect to PostgreSQL.');
    }

    const sequelize = new Sequelize(databaseUrl, {
      dialect: process.env.DB_DIALECT,
      logging: process.env.DB_LOGGING === 'true' ? console.log : false,
      pool: {
        max: Number(process.env.DB_POOL_MAX),
        min: Number(process.env.DB_POOL_MIN),
        idle: Number(process.env.DB_POOL_IDLE_MS),
        acquire: Number(process.env.DB_POOL_ACQUIRE_MS),
      },
    });
    connection = sequelize.authenticate().then(() => {
      database = sequelize;
      return database;
    }, async (error) => {
      try {
        await sequelize.close();
      } finally {
        connection = undefined;
        throw error;
      }
    });
  }

  return connection;
}

function getDatabase() {
  if (!database) {
    throw new Error('Call connectDatabase() before using a repository.');
  }

  return database;
}

module.exports = { connectDatabase, getDatabase };
