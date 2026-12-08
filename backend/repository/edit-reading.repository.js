const { Op } = require('sequelize');
const { getDatabase } = require('../db/database');
const { getReadingModel, isReadingSlotConflict } = require('./reading-model');

function createEditReadingRepository() {
  async function editReading({ id, userId }, prepareChanges) {
    const database = getDatabase();
    const model = getReadingModel();

    return database.transaction(async (transaction) => {
      const reading = await model.findOne({ where: { id, userId }, transaction, lock: true });

      if (!reading) {
        return { notFound: true };
      }

      const { changes, validationError } = await prepareChanges(reading, async (date) => {
        const readings = await model.findAll({
          where: { userId, date, id: { [Op.ne]: id } },
          attributes: ['slot'],
          transaction,
        });

        return readings.map((item) => item.slot);
      });

      if (validationError) {
        return { validationError };
      }

      await reading.update(changes, { transaction });

      return { reading };
    });
  }

  return { editReading, isReadingSlotConflict };
}

module.exports = { createEditReadingRepository };
