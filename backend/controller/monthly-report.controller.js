const { createMonthlyReportService } = require('../service/monthly-report.service');
const { isValidDate } = require('./reading-validation');

function createMonthlyReportController() {
  const service = createMonthlyReportService();

  async function monthlyReport(req, res) {
    const { date } = req.query;

    if (!isValidDate(date) || date.startsWith('0001-01-')) {
      return res.status(400).json({ message: 'Please select a valid report date in YYYY-MM-DD format.' });
    }

    const report = await service.monthlyReport({ userId: req.session.userId, date });

    return res.status(200).json(report);
  }

  return { monthlyReport };
}

module.exports = { createMonthlyReportController };
