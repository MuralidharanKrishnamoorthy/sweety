const { getDatabase } = require('../db/database');
const { defineUserModel } = require('../models/user.model');

function getUserModel() {
  const database = getDatabase();
  return database.models.User ?? defineUserModel(database);
}

module.exports = { getUserModel };
