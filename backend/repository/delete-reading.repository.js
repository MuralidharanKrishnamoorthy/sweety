const { getReadingModel } = require('./reading-model');

function createDeleteReadingRepository() {
  async function deleteReading({ id, userId }) {
    return getReadingModel().destroy({ where: { id, userId } });
  }

  return { deleteReading };
}

module.exports = { createDeleteReadingRepository };
