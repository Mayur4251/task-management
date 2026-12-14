import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

function TaskDistributionChart({ chartData, statusColors, percentage }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={83} paddingAngle={4} stroke="none">
            {chartData.map((entry, index) => <Cell key={entry.name} fill={statusColors[index]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="chart-center"><strong>{percentage}%</strong><span>complete</span></div>
    </div>
  )
}

export default TaskDistributionChart
