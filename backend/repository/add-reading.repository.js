const { getReadingModel, isReadingSlotConflict } = require('./reading-model');

function createAddReadingRepository() {
  async function findSlotsForDate({ userId, date }) {
    const readings = await getReadingModel().findAll({
      where: { userId, date },
      attributes: ['slot'],
    });

    return readings.map((reading) => reading.slot);
  }

  async function createReading({ userId, date, slot, value }) {
    try {
      return await getReadingModel().create({ userId, date, slot, value });
    } catch (error) {
      if (isReadingSlotConflict(error)) {
        return null;
      }

      throw error;
    }
  }

  return { findSlotsForDate, createReading };
}

module.exports = { createAddReadingRepository };
