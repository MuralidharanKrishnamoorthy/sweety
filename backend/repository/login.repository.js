const { getUserModel } = require('./user-model');

function createLoginRepository() {
  async function findUserByEmail(email) {
    return getUserModel().findOne({ where: { email }, attributes: ['id', 'passwordHash'] });
  }

  return { findUserByEmail };
}

module.exports = { createLoginRepository };
