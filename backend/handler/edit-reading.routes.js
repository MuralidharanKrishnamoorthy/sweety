const { Router } = require('express');
const { createEditReadingController } = require('../controller/edit-reading.controller');
const { requireAuthentication } = require('../middleware/session.middleware');

function createEditReadingRoutes() {
  const router = Router();
  const controller = createEditReadingController();

  router.patch('/readings/:id', requireAuthentication, controller.editReading);

  return router;
}

module.exports = { createEditReadingRoutes };
