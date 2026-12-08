const { Op, cast, col, where } = require('sequelize');
const { getReadingModel } = require('./reading-model');

function createListReadingsRepository() {
  async function listReadings({ userId, limit, offset, search }) {
    const filters = { userId };

    if (search) {
      const pattern = '%' + search.replace(/[\\%_]/g, '\\$&') + '%';
      filters[Op.or] = ['date', 'slot', 'value'].map((field) => (
        where(cast(col(field), 'text'), { [Op.iLike]: pattern })
      ));
    }

    return getReadingModel().findAndCountAll({
      where: filters,
      attributes: ['id', 'date', 'slot', 'value'],
      order: [['date', 'DESC'], ['id', 'DESC']],
      limit,
      offset,
    });
  }

  return { listReadings };
}

module.exports = { createListReadingsRepository };
