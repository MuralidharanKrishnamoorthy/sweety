const { createLoginService } = require('../service/login.service');

function createLoginController() {
  const loginService = createLoginService();

  async function login(req, res, next) {
    const { email, password } = req.body ?? {};
    const fields = { email, password };
    const invalidFields = Object.keys(fields).filter((field) => {
      const value = fields[field];
      return typeof value !== 'string' || value.trim().length === 0;
    });

    if (invalidFields.length > 0) {
      return res.status(400).json({
        message: 'Email and password must be non-empty strings.',
        invalidFields,
      });
    }

    const userId = await loginService.login(fields);

    if (userId === null) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    return req.session.regenerate((error) => {
      if (error) {
        return next(error);
      }

      req.session.userId = userId;

      return req.session.save((error) => {
        if (error) {
          return next(error);
        }

        return res.status(200).json({ message: 'Login successful.' });
      });
    });
  }

  return { login };
}

module.exports = { createLoginController };
