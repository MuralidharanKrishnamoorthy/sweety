const { getUserModel } = require('./user-model');

function createRegisterRepository() {
  async function createUser({ name, email, passwordHash }) {
    return getUserModel().create({ name, email, passwordHash });
  }

  return { createUser };
}

module.exports = { createRegisterRepository };
