const { READING_SLOTS } = require('../models/reading.model');

function duplicateSlotMessage(slot) {
  const article = slot === 'Morning (fasting)' ? 'a' : 'an';
  return `You already have ${article} ${slot} reading for this date.`;
}

function validateReadingSlots(slots, slot) {
  if (slots.length >= READING_SLOTS.length) {
    return 'You can add only 4 readings per day.';
  }
  if (slots.includes(slot)) {
    return duplicateSlotMessage(slot);
  }

  return null;
}

module.exports = { duplicateSlotMessage, validateReadingSlots };
