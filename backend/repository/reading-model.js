const { UniqueConstraintError } = require('sequelize');
const { getDatabase } = require('../db/database');
const { defineReadingModel, READING_SLOT_CONSTRAINT } = require('../models/reading.model');

function getReadingModel() {
  const database = getDatabase();

  return database.models.Reading ?? defineReadingModel(database);
}

function isReadingSlotConflict(error) {
  return error instanceof UniqueConstraintError && error.parent?.constraint === READING_SLOT_CONSTRAINT;
}

module.exports = { getReadingModel, isReadingSlotConflict };
