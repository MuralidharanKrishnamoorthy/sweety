const assert = require('node:assert/strict');
const test = require('node:test');
const { summarizeReadings } = require('../service/report-summary');
const repository = require('../repository/report.repository');

test('report summaries round the average and describe an empty period', () => {
  assert.deepEqual(summarizeReadings([90, 101, 102].map((value) => ({ value }))), {
    highest: 102, lowest: 90, average: 97.7, count: 3,
  });
  assert.deepEqual(summarizeReadings([]), {
    highest: null, lowest: null, average: null, count: 0, message: 'No readings found for this period.',
  });
});

test('reports pass the selected user and exact date range to the repository', async (context) => {
  const calls = [];
  context.mock.method(repository, 'createReportRepository', () => ({
    async findReadingsInRange(filters) {
      calls.push(filters);
      return [];
    },
  }));
  const { createDailyReportService } = require('../service/daily-report.service');
  const { createMonthToDateReportService } = require('../service/month-to-date-report.service');
  const { createMonthlyReportService } = require('../service/monthly-report.service');
  const userId = 'test-user';
  const date = '2024-03-15';

  await createDailyReportService().dailyReport({ userId, date });
  await createMonthToDateReportService().monthToDateReport({ userId, date });
  await createMonthlyReportService().monthlyReport({ userId, date });

  assert.deepEqual(calls, [
    { userId, startDate: '2024-03-15', endDate: '2024-03-15' },
    { userId, startDate: '2024-03-01', endDate: '2024-03-15' },
    { userId, startDate: '2024-02-01', endDate: '2024-02-29' },
  ]);
});
