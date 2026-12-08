const { Router } = require('express');
const { createListReadingsController } = require('../controller/list-readings.controller');
const { requireAuthentication } = require('../middleware/session.middleware');

function createListReadingsRoutes() {
  const router = Router();
  const controller = createListReadingsController();

  router.get('/readings', requireAuthentication, controller.listReadings);

  return router;
}

module.exports = { createListReadingsRoutes };
