import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const series = [
  { slot: 'Morning (fasting)', color: '#a93815' },
  { slot: 'After breakfast', color: '#95621a', dash: '5 3' },
  { slot: 'After lunch', color: '#316b62', dash: '2 3' },
  { slot: 'After dinner', color: '#65446f', dash: '8 3 2 3' },
];

const MonthlyReadingsChart = ({ readings, startDate, endDate }) => {
  const month = startDate.slice(0, 7);
  const lastDay = Number(endDate.slice(-2));
  const days = Array.from({ length: lastDay }, (_, index) => ({ day: index + 1 }));

  for (const { date, slot, value } of readings) {
    days[Number(date.slice(-2)) - 1][slot] = value;
  }

  return (
    <section className="dashboard-card monthly-chart-card" aria-labelledby="monthly-chart-heading">
      <div className="dashboard-card-heading section-heading">
        <h2 id="monthly-chart-heading">Monthly glucose trend</h2>
        <span className="dashboard-meta">mg/dl</span>
      </div>
      <div className="monthly-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={days} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
            <CartesianGrid vertical={false} stroke="#e0d1bc" />
            <XAxis dataKey="day" ticks={[1, 5, 10, 15, 20, 25, lastDay]} tick={{ fill: '#6e5a4a', fontSize: 12 }} />
            <YAxis width={42} tick={{ fill: '#6e5a4a', fontSize: 12 }} domain={['auto', 'auto']} />
            <Tooltip
              labelFormatter={(day) => `${month}-${String(day).padStart(2, '0')}`}
              formatter={(value, slot) => [`${value} mg/dl`, slot]}
            />
            <Legend />
            {series.map(({ slot, color, dash }) => (
              <Line
                key={slot}
                dataKey={slot}
                stroke={color}
                strokeDasharray={dash}
                strokeWidth={2}
                dot={{ r: 3 }}
                connectNulls
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default MonthlyReadingsChart;
