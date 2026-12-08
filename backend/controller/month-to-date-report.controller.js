const { createMonthToDateReportService } = require('../service/month-to-date-report.service');
const { isValidDate } = require('./reading-validation');

function createMonthToDateReportController() {
  const service = createMonthToDateReportService();

  async function monthToDateReport(req, res) {
    const { date } = req.query;

    if (!isValidDate(date)) {
      return res.status(400).json({ message: 'Please select a valid report date in YYYY-MM-DD format.' });
    }

    const report = await service.monthToDateReport({ userId: req.session.userId, date });

    return res.status(200).json(report);
  }

  return { monthToDateReport };
}

module.exports = { createMonthToDateReportController };
