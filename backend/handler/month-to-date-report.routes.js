const { Router } = require('express');
const { createMonthToDateReportController } = require('../controller/month-to-date-report.controller');
const { requireAuthentication } = require('../middleware/session.middleware');

function createMonthToDateReportRoutes() {
  const router = Router();
  const controller = createMonthToDateReportController();

  router.get('/reports/month-to-date', requireAuthentication, controller.monthToDateReport);

  return router;
}

module.exports = { createMonthToDateReportRoutes };
