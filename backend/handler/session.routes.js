const { Router } = require('express');
const { requireAuthentication } = require('../middleware/session.middleware');

function createSessionRoutes() {
  const router = Router();

  router.get('/session', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  }, requireAuthentication, (req, res) => res.sendStatus(204));

  return router;
}

module.exports = { createSessionRoutes };
