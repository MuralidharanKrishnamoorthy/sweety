const { createRegisterService } = require('../service/register.service');

const MIN_PASSWORD_LENGTH = 8;

function createRegisterController() {
  const registerService = createRegisterService();

  async function register(req, res) {
    const { name, email, password } = req.body ?? {};
    const fields = { name, email, password };
    const invalidFields = Object.keys(fields).filter((field) => {
      const value = fields[field];
      return typeof value !== 'string' || value.trim().length === 0;
    });

    if (invalidFields.length > 0) {
      return res.status(400).json({
        message: 'Name, email, and password must be non-empty strings.',
        invalidFields,
      });
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        message: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
        invalidFields: ['password'],
      });
    }

    await registerService.register(fields);

    return res.status(201).json({ message: 'Registration successful.' });
  }

  return { register };
}

module.exports = { createRegisterController };
