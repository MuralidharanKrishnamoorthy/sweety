const { Router } = require('express');
const { createRegisterRoutes } = require('./register.routes');
const { createLoginRoutes } = require('./login.routes');
const { createLogoutRoutes } = require('./logout.routes');
const { createSessionRoutes } = require('./session.routes');
const { createAddReadingRoutes } = require('./add-reading.routes');
const { createListReadingsRoutes } = require('./list-readings.routes');
const { createEditReadingRoutes } = require('./edit-reading.routes');
const { createDeleteReadingRoutes } = require('./delete-reading.routes');
const { createDailyReportRoutes } = require('./daily-report.routes');
const { createMonthToDateReportRoutes } = require('./month-to-date-report.routes');
const { createMonthlyReportRoutes } = require('./monthly-report.routes');

function createRoutes() {
  const router = Router();

  router.use(createRegisterRoutes());
  router.use(createLoginRoutes());
  router.use(createLogoutRoutes());
  router.use(createSessionRoutes());
  router.use(createAddReadingRoutes());
  router.use(createListReadingsRoutes());
  router.use(createEditReadingRoutes());
  router.use(createDeleteReadingRoutes());
  router.use(createDailyReportRoutes());
  router.use(createMonthToDateReportRoutes());
  router.use(createMonthlyReportRoutes());

  return router;
}

module.exports = { createRoutes };
