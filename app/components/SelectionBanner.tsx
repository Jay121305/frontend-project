'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { DateRange } from '../types';
import { formatDateRange } from '../utils/dateUtils';

interface SelectionBannerProps {
  selectedRange: DateRange;
  accentColor: string;
  onCreateNote: () => void;
}

const SelectionBanner: React.FC<SelectionBannerProps> = ({
  selectedRange,
  accentColor,
  onCreateNote,
}) => {
  const hasCompleteRange = selectedRange.start && selectedRange.end;

  if (!hasCompleteRange) return null;

  const dayCount = Math.abs(
    Math.ceil(
      (selectedRange.end!.getTime() - selectedRange.start!.getTime()) / (1000 * 60 * 60 * 24)
    ) + 1
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        className="absolute top-4 left-4 right-4 z-20 lg:left-auto lg:right-4 lg:w-80"
      >
        <div 
          className="rounded-xl p-4 shadow-lg backdrop-blur-sm border border-white/20"
          style={{ 
            backgroundColor: `${accentColor}e6`,
          }}
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-white/20">
              <Calendar size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-semibold text-sm">
                {dayCount} {dayCount === 1 ? 'Day' : 'Days'} Selected
              </h3>
              <p className="text-white/80 text-xs mt-0.5">
                {formatDateRange(selectedRange)}
              </p>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCreateNote}
            className="mt-3 w-full py-2 px-3 rounded-lg bg-white/20 hover:bg-white/30 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <Sparkles size={14} />
            Add Note for Selection
            <ArrowRight size={14} />
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SelectionBanner;
