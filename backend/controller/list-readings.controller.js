const { createListReadingsService } = require('../service/list-readings.service');

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

function parsePositiveInteger(value) {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null;

  const number = Number(value);

  return Number.isSafeInteger(number) && number > 0 ? number : null;
}

function createListReadingsController() {
  const service = createListReadingsService();

  async function listReadings(req, res) {
    const page = req.query.page === undefined ? 1 : parsePositiveInteger(req.query.page);
    const limit = req.query.limit === undefined ? DEFAULT_LIMIT : parsePositiveInteger(req.query.limit);
    const { search = '' } = req.query;

    if (page === null || limit === null || limit > MAX_LIMIT) {
      return res.status(400).json({ message: 'Page must be a positive integer and limit must be between 1 and 100.' });
    }
    if (!Number.isSafeInteger((page - 1) * limit)) {
      return res.status(400).json({ message: 'The requested page is too large.' });
    }
    if (typeof search !== 'string') {
      return res.status(400).json({ message: 'Search must be a single text value.' });
    }

    const result = await service.listReadings({ userId: req.session.userId, page, limit, search: search.trim() });

    return res.status(200).json(result);
  }

  return { listReadings };
}

module.exports = { createListReadingsController };
