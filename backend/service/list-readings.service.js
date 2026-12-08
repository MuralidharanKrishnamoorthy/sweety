const { createListReadingsRepository } = require('../repository/list-readings.repository');

function createListReadingsService() {
  const repository = createListReadingsRepository();

  async function listReadings({ userId, page, limit, search }) {
    const offset = (page - 1) * limit;
    const { rows, count } = await repository.listReadings({ userId, limit, offset, search });

    return {
      readings: rows,
      pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) },
    };
  }

  return { listReadings };
}

module.exports = { createListReadingsService };
