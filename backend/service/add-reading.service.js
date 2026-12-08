const { createAddReadingRepository } = require('../repository/add-reading.repository');
const { duplicateSlotMessage, validateReadingSlots } = require('./reading-rules');

function createAddReadingService() {
  const addReadingRepository = createAddReadingRepository();

  async function addReading({ userId, date, slot, value }) {
    const slots = await addReadingRepository.findSlotsForDate({ userId, date });
    const validationError = validateReadingSlots(slots, slot);

    if (validationError) {
      return { validationError };
    }

    const reading = await addReadingRepository.createReading({ userId, date, slot, value });

    if (reading === null) {
      return { validationError: duplicateSlotMessage(slot) };
    }

    return { reading };
  }

  return { addReading };
}

module.exports = { createAddReadingService };
