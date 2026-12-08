const { READING_SLOTS } = require('../models/reading.model');

function isValidDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith('0000-')) {
    return false;
  }

  const parsed = new Date(date);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

function validateReadingFields(fields, partial = false) {
  const { date, slot, value } = fields;

  if (!partial || Object.hasOwn(fields, 'value')) {
    if (value == null || (typeof value === 'string' && value.trim() === '')) {
      return 'Please enter a glucose value.';
    }
    if (!Number.isInteger(value) || value < 40 || value > 600) {
      return 'Value must be between 40 and 600 mg/dl.';
    }
  }

  if ((!partial || Object.hasOwn(fields, 'slot')) && !READING_SLOTS.includes(slot)) {
    return 'Please select a valid time slot.';
  }

  if (!partial || Object.hasOwn(fields, 'date')) {
    if (!isValidDate(date)) {
      return 'Please enter a valid date in YYYY-MM-DD format.';
    }
    if (date > new Date().toISOString().slice(0, 10)) {
      return 'Date cannot be in the future.';
    }
  }

  return null;
}

function isValidReadingId(id) {
  return typeof id === 'string' && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id);
}

module.exports = { isValidDate, isValidReadingId, validateReadingFields };
