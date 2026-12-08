const { createDeleteReadingRepository } = require('../repository/delete-reading.repository');

function createDeleteReadingService() {
  const repository = createDeleteReadingRepository();

  async function deleteReading({ id, userId }) {
    return (await repository.deleteReading({ id, userId })) > 0;
  }

  return { deleteReading };
}

module.exports = { createDeleteReadingService };
