const { createReportRepository } = require('../repository/report.repository');
const { summarizeReadings } = require('./report-summary');

function createMonthlyReportService() {
  const repository = createReportRepository();

  async function monthlyReport({ userId, date }) {
    const monthStart = new Date(date.slice(0, 7) + '-01');
    monthStart.setUTCDate(0);
    const endDate = monthStart.toISOString().slice(0, 10);
    const startDate = endDate.slice(0, 7) + '-01';
    const readings = await repository.findReadingsInRange({ userId, startDate, endDate });

    return { startDate, endDate, ...summarizeReadings(readings), readings };
  }

  return { monthlyReport };
}

module.exports = { createMonthlyReportService };
