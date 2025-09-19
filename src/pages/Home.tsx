import React from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SpendingChart from '../components/dashboard/SpendingChart';
import PaymentBreakdown from '../components/dashboard/PaymentBreakdown';
import UpcomingPayments from '../components/dashboard/UpcomingPayments';
import BillCard from '../components/dashboard/BillCard';
import { bills, currentUser } from '../data/mockData';

const Home: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Section d'en-tête avec solde */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-2"
        >
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold">Bonjour, {currentUser.name.split(' ')[0]}</h2>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-blue-100 rounded-full p-1.5"
            >
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
              </svg>
            </motion.div>
          </div>
          <p className="text-gray-600 mb-4">Voici un aperçu de vos paiements échelonnés</p>

          <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-lg font-medium opacity-90">Solde disponible</h3>
              <svg className="w-5 h-5 opacity-80" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex items-center mb-4">
              <h2 className="text-3xl font-bold mr-2">1 254,85 €</h2>
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">+350€</span>
            </div>

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                size="md" 
                className="border-white text-white hover:bg-white hover:bg-opacity-20"
              >
                Ajouter des fonds
              </Button>
              <Button 
                variant="primary" 
                size="md" 
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Payer une facture
              </Button>
            </div>
          </Card>
        </motion.section>

        {/* Résumé des paiements */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid grid-cols-2 gap-3"
        >
          <Card className="text-center">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-2">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-sm text-gray-500">Paiements réalisés</p>
              <h3 className="text-xl font-bold mt-1">3</h3>
            </div>
          </Card>
          <Card className="text-center">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                <svg className="w-5 h-5 text-orange-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-sm text-gray-500">Paiements à venir</p>
              <h3 className="text-xl font-bold mt-1">4</h3>
            </div>
          </Card>
        </motion.section>

        {/* Section graphiques */}
        <SpendingChart />

        {/* Section paiements à venir */}
        <UpcomingPayments />

        {/* Section répartition des paiements */}
        <PaymentBreakdown />

        {/* Section factures récentes */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Vos factures</h3>
            <button className="text-sm text-blue-600 font-medium hover:underline flex items-center">
              Voir tout
              <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {bills.slice(0, 3).map((bill, index) => (
            <BillCard key={bill.id} bill={bill} index={index} />
          ))}
        </motion.section>

        {/* Bouton d'action flottant */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            delay: 1 
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed right-6 bottom-24 w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg z-40"
        >
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </div>
    </Layout>
  );
};

export default Home;
