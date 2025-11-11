
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { HistoricalDataPoint } from '../types';

interface PerformanceChartProps {
  data: HistoricalDataPoint[];
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const isPositive = data.performanceChange >= 0;
      return (
        <div className="bg-gray-800 border border-gray-600 p-3 rounded-md shadow-lg text-sm">
          <p className="label font-semibold text-gray-200">{`${label}`}</p>
          <p className="intro text-gray-300">{`Price: $${data.price.toFixed(2)}`}</p>
          <p className={`desc ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
            {`Change: ${data.performanceChange.toFixed(2)}%`}
          </p>
        </div>
      );
    }
    return null;
};

export const PerformanceChart: React.FC<PerformanceChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
        <XAxis dataKey="year" stroke="#A0AEC0" />
        <YAxis stroke="#A0AEC0" tickFormatter={(value) => `$${value}`} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ color: '#E2E8F0' }}/>
        <Line type="monotone" dataKey="price" name="Year-End Price" stroke="#38B2AC" activeDot={{ r: 8 }} />
      </LineChart>
    </ResponsiveContainer>
  );
};
