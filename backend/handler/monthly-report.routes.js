const { Router } = require('express');
const { createMonthlyReportController } = require('../controller/monthly-report.controller');
const { requireAuthentication } = require('../middleware/session.middleware');

function createMonthlyReportRoutes() {
  const router = Router();
  const controller = createMonthlyReportController();

  router.get('/reports/monthly', requireAuthentication, controller.monthlyReport);

  return router;
}

module.exports = { createMonthlyReportRoutes };
