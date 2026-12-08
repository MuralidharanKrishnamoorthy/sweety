const { Router } = require('express');
const { createLoginController } = require('../controller/login.controller');

function createLoginRoutes() {
  const router = Router();
  const loginController = createLoginController();

  router.post('/login', loginController.login);

  return router;
}

module.exports = { createLoginRoutes };
