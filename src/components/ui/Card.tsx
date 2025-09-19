import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  delay?: number;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  animate = true,
  delay = 0
}) => {
  return animate ? (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.1 }}
      className={`bg-white rounded-2xl shadow-lg p-4 ${className}`}
    >
      {children}
    </motion.div>
  ) : (
    <div className={`bg-white rounded-2xl shadow-lg p-4 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
