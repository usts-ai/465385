import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { monthlySpending } from '../../data/mockData';

const SpendingChart: React.FC = () => {
  const formatYAxis = (tickItem: number) => {
    return `${tickItem}€`;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <p className="font-medium text-gray-700">{`${label}`}</p>
          <p className="font-bold text-blue-600">{`${payload[0].value}€`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">Dépenses Mensuelles</h3>
        <div className="flex space-x-2">
          <select className="text-sm border rounded-md py-1 px-2 text-gray-700 bg-gray-50">
            <option>6 Derniers Mois</option>
            <option>Cette Année</option>
            <option>Année Précédente</option>
          </select>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="h-64 w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlySpending} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <XAxis 
              dataKey="mois" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <YAxis 
              tickFormatter={formatYAxis}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
            <Bar 
              dataKey="montant" 
              fill="url(#barGradient)" 
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
              animationDuration={1500}
            />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </Card>
  );
};

export default SpendingChart;
