import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
      className="fixed inset-0 z-[10000] bg-[#ffffff] flex flex-col items-center justify-center"
    >
      <div className="w-64 h-[1px] bg-black/10 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-black"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 font-display text-6xl md:text-8xl font-bold tracking-tighter uppercase"
      >
        {progress}%
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        className="mt-2 font-mono text-[10px] uppercase tracking-[0.5em] font-light"
      >
        Axon_System_Init
      </motion.div>
    </motion.div>
  );
};
