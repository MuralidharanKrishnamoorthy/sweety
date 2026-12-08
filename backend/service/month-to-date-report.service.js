const { createReportRepository } = require('../repository/report.repository');
const { summarizeReadings } = require('./report-summary');

function createMonthToDateReportService() {
  const repository = createReportRepository();

  async function monthToDateReport({ userId, date }) {
    const startDate = date.slice(0, 7) + '-01';
    const endDate = date;
    const readings = await repository.findReadingsInRange({ userId, startDate, endDate });

    return { startDate, endDate, ...summarizeReadings(readings) };
  }

  return { monthToDateReport };
}

module.exports = { createMonthToDateReportService };
