'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { monthImages } from '../utils/constants';
import { getMonthYearString } from '../utils/dateUtils';

interface CalendarHeaderProps {
  currentDate: Date;
  onNavigate: (direction: 'prev' | 'next') => void;
  isFlipping: boolean;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  onNavigate,
  isFlipping,
}) => {
  const monthIndex = currentDate.getMonth();
  const monthImage = monthImages[monthIndex];
  const monthYear = getMonthYearString(currentDate);

  return (
    <div className="relative w-full">
      {/* Image Container with Flip Animation */}
      <div 
        className="relative w-full aspect-[4/3] lg:aspect-[16/10] rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none overflow-hidden"
        style={{ perspective: '1000px' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={monthIndex}
            initial={{ rotateY: isFlipping ? -90 : 0, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute inset-0"
            style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
          >
            <img
              src={monthImage.url}
              alt={monthImage.alt}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            {/* Month Title */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="absolute bottom-0 left-0 right-0 p-6 lg:p-8"
            >
              <h1 className="text-3xl lg:text-5xl font-bold text-white tracking-tight drop-shadow-lg">
                {monthYear}
              </h1>
              <p className="text-white/80 text-sm mt-2 hidden lg:block">
                📸 {monthImage.photographer}
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('prev')}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft size={24} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('next')}
            className="p-2 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
            aria-label="Next month"
          >
            <ChevronRight size={24} />
          </motion.button>
        </div>
      </div>

      {/* Binding Holes Effect - Desktop */}
      <div className="hidden lg:flex absolute top-0 right-0 h-full flex-col justify-around py-8 pr-2 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600 shadow-inner"
          />
        ))}
      </div>

      {/* Binding Holes Effect - Mobile */}
      <div className="flex lg:hidden absolute bottom-0 left-0 right-0 justify-around px-8 pb-2 pointer-events-none">
        {[...Array(7)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-gray-300/50 shadow-inner"
          />
        ))}
      </div>
    </div>
  );
};

export default CalendarHeader;
