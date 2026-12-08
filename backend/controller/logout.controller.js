const { promisify } = require('node:util');
const { SESSION_COOKIE_NAME, sessionCookieOptions } = require('../middleware/session.middleware');

function createLogoutController() {
  async function logout(req, res) {
    await promisify(req.session.destroy).call(req.session);
    res.clearCookie(SESSION_COOKIE_NAME, sessionCookieOptions);

    return res.sendStatus(204);
  }

  return { logout };
}

module.exports = { createLogoutController };
