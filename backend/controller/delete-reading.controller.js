const { createDeleteReadingService } = require('../service/delete-reading.service');
const { isValidReadingId } = require('./reading-validation');

function createDeleteReadingController() {
  const service = createDeleteReadingService();

  async function deleteReading(req, res) {
    const { id } = req.params;

    if (!isValidReadingId(id)) {
      return res.status(400).json({ message: 'Please enter a valid reading ID.' });
    }

    const deleted = await service.deleteReading({ id, userId: req.session.userId });

    if (!deleted) {
      return res.status(404).json({ message: 'Reading not found.' });
    }

    return res.sendStatus(204);
  }

  return { deleteReading };
}

module.exports = { createDeleteReadingController };
