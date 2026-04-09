'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { format, eachMonthOfInterval, startOfYear, endOfYear } from 'date-fns';
import { monthImages } from '../utils/constants';

interface MiniCalendarProps {
  currentDate: Date;
  onMonthSelect: (date: Date) => void;
  accentColor: string;
}

const MiniCalendar: React.FC<MiniCalendarProps> = ({
  currentDate,
  onMonthSelect,
  accentColor,
}) => {
  const year = currentDate.getFullYear();
  const months = eachMonthOfInterval({
    start: startOfYear(new Date(year, 0, 1)),
    end: endOfYear(new Date(year, 11, 31)),
  });

  const currentMonth = currentDate.getMonth();

  return (
    <div className="grid grid-cols-4 gap-2 p-4">
      {months.map((month, index) => {
        const isCurrentMonth = index === currentMonth;
        const monthImage = monthImages[index];

        return (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onMonthSelect(month)}
            className={`relative p-2 rounded-lg text-center overflow-hidden transition-all ${
              isCurrentMonth 
                ? 'ring-2 ring-offset-2 dark:ring-offset-gray-900' 
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            style={isCurrentMonth ? { 
              // @ts-expect-error CSS custom property
              '--tw-ring-color': accentColor 
            } : undefined}
          >
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                background: `linear-gradient(135deg, ${monthImage.accentColor}40, transparent)`,
              }}
            />
            <span className={`relative text-xs font-medium ${
              isCurrentMonth 
                ? 'text-gray-900 dark:text-white' 
                : 'text-gray-600 dark:text-gray-400'
            }`}>
              {format(month, 'MMM')}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default MiniCalendar;
