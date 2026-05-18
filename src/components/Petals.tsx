import React, { useMemo } from 'react';
import { motion } from 'motion/react';

const PETAL_COUNT = 15;

export default function Petals() {
  const petals = useMemo(() => {
    return [...Array(PETAL_COUNT)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 20,
      size: 15 + Math.random() * 30,
      rotate: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -50, x: 0, opacity: 0, rotate: petal.rotate }}
          animate={{ 
            y: '110vh',
            x: [0, 50, -50, 0],
            opacity: [0, 0.4, 0.4, 0],
            rotate: petal.rotate + 360
          }}
          transition={{ 
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear'
          }}
          className="absolute"
          style={{ 
            left: petal.left,
            width: petal.size,
            height: petal.size,
          }}
        >
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-luxury-red/20">
            <path d="M50 0 C70 30 100 50 100 100 C50 100 0 100 0 100 C0 50 30 30 50 0" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
