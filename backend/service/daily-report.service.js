const { createReportRepository } = require('../repository/report.repository');
const { summarizeReadings } = require('./report-summary');

function createDailyReportService() {
  const repository = createReportRepository();

  async function dailyReport({ userId, date }) {
    const startDate = date;
    const endDate = date;
    const readings = await repository.findReadingsInRange({ userId, startDate, endDate });

    return { startDate, endDate, ...summarizeReadings(readings), readings };
  }

  return { dailyReport };
}

module.exports = { createDailyReportService };
