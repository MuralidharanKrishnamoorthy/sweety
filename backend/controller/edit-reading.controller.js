const { createEditReadingService } = require('../service/edit-reading.service');
const { isValidReadingId, validateReadingFields } = require('./reading-validation');

function createEditReadingController() {
  const service = createEditReadingService();

  async function editReading(req, res) {
    const { id } = req.params;

    if (!isValidReadingId(id)) {
      return res.status(400).json({ message: 'Please enter a valid reading ID.' });
    }

    const body = req.body ?? {};
    const changes = Object.fromEntries(
      ['date', 'slot', 'value'].filter((field) => Object.hasOwn(body, field))
        .map((field) => [field, body[field]]),
    );

    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ message: 'Please provide a date, time slot, or glucose value.' });
    }

    const fieldError = validateReadingFields(changes, true);

    if (fieldError) {
      return res.status(400).json({ message: fieldError });
    }

    const { reading, notFound, validationError } = await service.editReading({
      id,
      userId: req.session.userId,
      changes,
    });

    if (notFound) {
      return res.status(404).json({ message: 'Reading not found.' });
    }
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    return res.status(200).json({ reading });
  }

  return { editReading };
}

module.exports = { createEditReadingController };
