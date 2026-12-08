const { createEditReadingRepository } = require('../repository/edit-reading.repository');
const { duplicateSlotMessage, validateReadingSlots } = require('./reading-rules');

function createEditReadingService() {
  const repository = createEditReadingRepository();

  async function editReading({ id, userId, changes }) {
    let targetSlot;

    try {
      return await repository.editReading({ id, userId }, async (reading, findOtherSlots) => {
        const date = changes.date ?? reading.date;
        targetSlot = changes.slot ?? reading.slot;
        const slots = await findOtherSlots(date);
        const validationError = validateReadingSlots(slots, targetSlot);

        return { changes, validationError };
      });
    } catch (error) {
      if (repository.isReadingSlotConflict(error)) {
        return { validationError: duplicateSlotMessage(targetSlot) };
      }

      throw error;
    }
  }

  return { editReading };
}

module.exports = { createEditReadingService };
