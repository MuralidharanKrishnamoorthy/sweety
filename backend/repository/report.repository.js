const { Op } = require('sequelize');
const { getReadingModel } = require('./reading-model');

function createReportRepository() {
  async function findReadingsInRange({ userId, startDate, endDate }) {
    return getReadingModel().findAll({
      where: { userId, date: { [Op.between]: [startDate, endDate] } },
      attributes: ['date', 'slot', 'value'],
      raw: true,
    });
  }

  return { findReadingsInRange };
}

module.exports = { createReportRepository };
