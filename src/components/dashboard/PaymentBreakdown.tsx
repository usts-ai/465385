import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { paymentBreakdown } from '../../data/mockData';

const COLORS = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#6366F1'];

const PaymentBreakdown: React.FC = () => {
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-md rounded-md border border-gray-100">
          <p className="font-medium text-gray-700">{`${payload[0].name}`}</p>
          <p className="font-bold" style={{ color: payload[0].color }}>{`${payload[0].value}€`}</p>
        </div>
      );
    }
    return null;
  };

  const totalAmount = paymentBreakdown.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="mb-6">
      <h3 className="font-bold text-lg mb-2">Répartition des Paiements</h3>
      <p className="text-gray-600 text-sm mb-4">Montant total: {totalAmount}€</p>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="h-64 w-full"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={paymentBreakdown}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              animationDuration={1500}
              animationBegin={300}
            >
              {paymentBreakdown.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                  stroke="none"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              layout="vertical" 
              verticalAlign="middle" 
              align="right"
              wrapperStyle={{ fontSize: "12px" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>
    </Card>
  );
};

export default PaymentBreakdown;
