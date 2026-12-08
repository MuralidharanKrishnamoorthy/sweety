const { createAddReadingService } = require('../service/add-reading.service');
const { validateReadingFields } = require('./reading-validation');

function createAddReadingController() {
  const addReadingService = createAddReadingService();

  async function addReading(req, res) {
    const { date, slot, value } = req.body ?? {};

    const fieldError = validateReadingFields({ date, slot, value });

    if (fieldError) {
      return res.status(400).json({ message: fieldError });
    }

    const { reading, validationError } = await addReadingService.addReading({
      userId: req.session.userId,
      date,
      slot,
      value,
    });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    return res.status(201).json({ reading });
  }

  return { addReading };
}

module.exports = { createAddReadingController };
