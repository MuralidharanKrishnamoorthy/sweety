function summarizeReadings(readings) {
  const count = readings.length;

  if (count === 0) {
    return { count, highest: null, lowest: null, average: null, message: 'No readings found for this period.' };
  }

  let highest = readings[0].value;
  let lowest = highest;
  let total = 0;

  for (const { value } of readings) {
    highest = Math.max(highest, value);
    lowest = Math.min(lowest, value);
    total += value;
  }

  return { count, highest, lowest, average: Math.round(total * 10 / count) / 10 };
}

module.exports = { summarizeReadings };
