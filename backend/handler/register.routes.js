const { Router } = require('express');
const { createRegisterController } = require('../controller/register.controller');

function createRegisterRoutes() {
  const router = Router();
  const registerController = createRegisterController();

  router.post('/register', registerController.register);

  return router;
}

module.exports = { createRegisterRoutes };
