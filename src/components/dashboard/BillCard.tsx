import React from 'react';
import { motion } from 'framer-motion';
import { Bill } from '../../data/mockData';
import Card from '../ui/Card';

interface BillCardProps {
  bill: Bill;
  index: number;
}

const BillCard: React.FC<BillCardProps> = ({ bill, index }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-orange-100 text-orange-700';
      case 'upcoming':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const progressPercentage = (bill.paymentPlan.completedPayments / bill.paymentPlan.installments) * 100;

  return (
    <Card delay={index} className="mb-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg">{bill.title}</h3>
          <p className="text-gray-600 text-sm">{bill.category}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(bill.paymentStatus)}`}>
          {bill.paymentStatus === 'paid' ? 'Payé' : bill.paymentStatus === 'pending' ? 'En attente' : 'À venir'}
        </div>
      </div>
      
      <div className="mt-3">
        <div className="flex justify-between items-center text-sm mb-1">
          <span className="text-gray-600">Progression</span>
          <span className="font-medium">{bill.paymentPlan.completedPayments}/{bill.paymentPlan.installments}</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, delay: index * 0.2 }}
            className="h-full bg-blue-600 rounded-full"
          />
        </div>
      </div>
      
      <div className="mt-4 flex justify-between items-center">
        <div>
          <p className="text-xs text-gray-500">Prochain paiement</p>
          <p className="font-medium">{bill.paymentPlan.nextPaymentDate}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Mensualité</p>
          <p className="font-semibold text-blue-700">{bill.paymentPlan.installmentAmount.toFixed(2)} €</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Montant total</p>
          <p className="font-semibold">{bill.amount.toFixed(2)} €</p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="mt-3 w-full py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
      >
        Voir les détails
      </motion.button>
    </Card>
  );
};

export default BillCard;
