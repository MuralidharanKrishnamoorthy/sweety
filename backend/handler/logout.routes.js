const { Router } = require('express');
const { createLogoutController } = require('../controller/logout.controller');

function createLogoutRoutes() {
  const router = Router();
  const logoutController = createLogoutController();

  router.post('/logout', logoutController.logout);

  return router;
}

module.exports = { createLogoutRoutes };
