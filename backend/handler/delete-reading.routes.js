const { Router } = require('express');
const { createDeleteReadingController } = require('../controller/delete-reading.controller');
const { requireAuthentication } = require('../middleware/session.middleware');

function createDeleteReadingRoutes() {
  const router = Router();
  const controller = createDeleteReadingController();

  router.delete('/readings/:id', requireAuthentication, controller.deleteReading);

  return router;
}

module.exports = { createDeleteReadingRoutes };
