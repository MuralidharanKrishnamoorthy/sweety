const bcrypt = require('bcrypt');
const { createLoginRepository } = require('../repository/login.repository');

function createLoginService() {
  const loginRepository = createLoginRepository();

  async function login({ email, password }) {
    const user = await loginRepository.findUserByEmail(email);

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return null;
    }

    return user.id;
  }

  return { login };
}

module.exports = { createLoginService };
