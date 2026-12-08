const { createDailyReportService } = require('../service/daily-report.service');
const { isValidDate } = require('./reading-validation');

function createDailyReportController() {
  const service = createDailyReportService();

  async function dailyReport(req, res) {
    const { date } = req.query;

    if (!isValidDate(date)) {
      return res.status(400).json({ message: 'Please select a valid report date in YYYY-MM-DD format.' });
    }

    const report = await service.dailyReport({ userId: req.session.userId, date });

    return res.status(200).json(report);
  }

  return { dailyReport };
}

module.exports = { createDailyReportController };
