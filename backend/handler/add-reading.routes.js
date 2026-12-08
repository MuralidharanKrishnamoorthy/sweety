const { Router } = require('express');
const { createAddReadingController } = require('../controller/add-reading.controller');
const { requireAuthentication } = require('../middleware/session.middleware');

function createAddReadingRoutes() {
  const router = Router();
  const addReadingController = createAddReadingController();

  router.post('/readings', requireAuthentication, addReadingController.addReading);

  return router;
}

module.exports = { createAddReadingRoutes };
