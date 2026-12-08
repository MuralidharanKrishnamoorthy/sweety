const assert = require('node:assert/strict');
const test = require('node:test');
const { validateReadingFields, isValidDate } = require('../controller/reading-validation');
const { validateReadingSlots } = require('../service/reading-rules');
const { READING_SLOTS } = require('../models/reading.model');

const reading = { date: '2024-02-29', slot: 'After lunch', value: 100 };

test('glucose values must be whole numbers from 40 through 600', () => {
  assert.equal(validateReadingFields({ ...reading, value: undefined }), 'Please enter a glucose value.');
  for (const value of [39, 601, 100.5, '100']) {
    assert.equal(validateReadingFields({ ...reading, value }), 'Value must be between 40 and 600 mg/dl.');
  }
  for (const value of [40, 600]) {
    assert.equal(validateReadingFields({ ...reading, value }), null);
  }
});

test('reading dates must be real calendar dates and cannot be in the future', () => {
  assert.equal(isValidDate('2024-02-29'), true);
  assert.equal(isValidDate('2024-02-30'), false);
  assert.equal(validateReadingFields({ ...reading, date: '9999-01-01' }), 'Date cannot be in the future.');
  assert.equal(validateReadingFields({ ...reading, slot: 'Midnight' }), 'Please select a valid time slot.');
});

test('a day allows one reading per slot and at most four readings', () => {
  assert.equal(validateReadingSlots(['After lunch'], 'After lunch'), 'You already have an After lunch reading for this date.');
  assert.equal(validateReadingSlots(READING_SLOTS, 'After lunch'), 'You can add only 4 readings per day.');
  assert.equal(validateReadingSlots(['After lunch'], 'After dinner'), null);
});
