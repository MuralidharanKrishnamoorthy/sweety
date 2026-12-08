const { Router } = require('express');
const { createDailyReportController } = require('../controller/daily-report.controller');
const { requireAuthentication } = require('../middleware/session.middleware');

function createDailyReportRoutes() {
  const router = Router();
  const controller = createDailyReportController();

  router.get('/reports/daily', requireAuthentication, controller.dailyReport);

  return router;
}

module.exports = { createDailyReportRoutes };
