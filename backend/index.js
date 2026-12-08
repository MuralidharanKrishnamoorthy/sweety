const express = require('express');
const { connectDatabase } = require('./db/database');
const { createRoutes } = require('./handler/routes');
const { createSessionMiddleware } = require('./middleware/session.middleware');

function createApp() {
  const app = express();

  app.use(express.json());
  app.use(createSessionMiddleware());
  app.use(createRoutes());

  return app;
}

async function startServer() {
  const database = await connectDatabase();

  try {
    const app = createApp();
    const port = Number(process.env.PORT ?? 3000);
    app.listen(port, (error) => {
      if (error) {
        database.close().finally(() => {
          console.error(error.message);
          process.exitCode = 1;
        });
        return;
      }

      console.log('Sweety API listening on port %d.', port);
    });
  } catch (error) {
    await database.close();
    throw error;
  }
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { createApp };
