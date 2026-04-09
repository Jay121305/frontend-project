'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Monitor, X, CalendarDays } from 'lucide-react';
import { Theme, DateRange } from '../types';
import { formatDateRange } from '../utils/dateUtils';

interface ToolbarProps {
  theme: Theme;
  onThemeToggle: () => void;
  selectedRange: DateRange;
  onClearSelection: () => void;
  accentColor: string;
}

const Toolbar: React.FC<ToolbarProps> = ({
  theme,
  onThemeToggle,
  selectedRange,
  onClearSelection,
  accentColor,
}) => {
  const getThemeIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun size={18} />;
      case 'dark':
        return <Moon size={18} />;
      default:
        return <Monitor size={18} />;
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case 'light':
        return 'Light';
      case 'dark':
        return 'Dark';
      default:
        return 'Auto';
    }
  };

  const hasSelection = selectedRange.start !== null;

  const getDayCount = () => {
    if (!selectedRange.start || !selectedRange.end) return 0;
    return Math.abs(
      Math.ceil(
        (selectedRange.end.getTime() - selectedRange.start.getTime()) / (1000 * 60 * 60 * 24)
      ) + 1
    );
  };

  return (
    <div className="flex items-center gap-3 flex-1">
      {/* Selection Info */}
      <div className="flex items-center gap-2 flex-1">
        {hasSelection ? (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
            style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
          >
            <CalendarDays size={16} />
            <span className="hidden sm:inline">{formatDateRange(selectedRange)}</span>
            <span className="sm:hidden">
              {getDayCount()} {getDayCount() === 1 ? 'day' : 'days'}
            </span>
            <button
              onClick={onClearSelection}
              className="p-0.5 rounded-full hover:bg-black/10 transition-colors"
              aria-label="Clear selection"
            >
              <X size={14} />
            </button>
          </motion.div>
        ) : (
          <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
            Click to select a date, click again to set range
          </span>
        )}
      </div>

      {/* Theme Toggle */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onThemeToggle}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        aria-label={`Current theme: ${getThemeLabel()}. Click to switch.`}
      >
        {getThemeIcon()}
        <span className="hidden sm:inline">{getThemeLabel()}</span>
      </motion.button>
    </div>
  );
};

export default Toolbar;
