import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { upcomingPayments } from '../../data/mockData';

const UpcomingPayments: React.FC = () => {
  return (
    <Card className="mb-6">
      <h3 className="font-bold text-lg mb-4">Paiements à venir</h3>
      
      <div className="space-y-3">
        {upcomingPayments.map((payment, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.2, duration: 0.4 }}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="font-medium">{payment.facture}</p>
                <p className="text-sm text-gray-500">{payment.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-blue-600">{payment.montant.toFixed(2)} €</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="mt-4 w-full py-2.5 text-sm font-medium text-center text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
      >
        Voir tous les paiements
      </motion.button>
    </Card>
  );
};

export default UpcomingPayments;
