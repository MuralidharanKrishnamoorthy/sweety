const bcrypt = require('bcrypt');
const { createRegisterRepository } = require('../repository/register.repository');

const PASSWORD_SALT_ROUNDS = 12;

function createRegisterService() {
  const registerRepository = createRegisterRepository();

  async function register({ name, email, password }) {
    const passwordHash = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS);

    await registerRepository.createUser({ name, email, passwordHash });
  }

  return { register };
}

module.exports = { createRegisterService };
