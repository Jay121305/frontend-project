'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { DateRange } from '../types';
import {
  getCalendarDaysMonday,
  isSameMonth,
  isSameDay,
  isInDateRange,
  isRangeStart,
  isRangeEnd,
  getHolidayForDate,
  format,
} from '../utils/dateUtils';

interface CalendarGridProps {
  currentDate: Date;
  selectedRange: DateRange;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
  hoveredDate: Date | null;
  accentColor: string;
}

// Day names starting from Monday (like reference image)
const dayHeaders = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentDate,
  selectedRange,
  onDateClick,
  onDateHover,
  hoveredDate,
  accentColor,
}) => {
  const days = getCalendarDaysMonday(currentDate);
  const today = new Date();

  const getPreviewRange = (): DateRange => {
    if (selectedRange.start && !selectedRange.end && hoveredDate) {
      return { start: selectedRange.start, end: hoveredDate };
    }
    return selectedRange;
  };

  const previewRange = getPreviewRange();

  const renderDay = (day: Date, index: number) => {
    const isCurrentMonth = isSameMonth(day, currentDate);
    const isToday = isSameDay(day, today);
    const isStart = isRangeStart(day, previewRange);
    const isEnd = isRangeEnd(day, previewRange);
    const isInRange = isInDateRange(day, previewRange) && !isStart && !isEnd;
    const holiday = getHolidayForDate(day);
    
    // Get day of week (0 = Sunday, 6 = Saturday)
    const dayOfWeek = day.getDay();
    const isSaturday = dayOfWeek === 6;
    const isSunday = dayOfWeek === 0;

    // Determine text color
    let textColor = 'text-gray-800';
    if (!isCurrentMonth) {
      textColor = 'text-gray-300';
    } else if (isStart || isEnd) {
      textColor = 'text-white';
    } else if (isSaturday) {
      textColor = 'text-blue-500 font-semibold';
    } else if (isSunday) {
      textColor = 'text-red-500 font-semibold';
    }

    return (
      <motion.div
        key={index}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.008, duration: 0.2 }}
        className="relative flex items-center justify-center"
      >
        {/* Range Background */}
        {(isInRange || isStart || isEnd) && selectedRange.start && (previewRange.end || hoveredDate) && (
          <div
            className={`absolute inset-y-0 ${
              isStart ? 'left-1/2 right-0' : 
              isEnd ? 'left-0 right-1/2' : 
              'left-0 right-0'
            }`}
            style={{ backgroundColor: `${accentColor}20` }}
          />
        )}

        <button
          onClick={() => isCurrentMonth && onDateClick(day)}
          onMouseEnter={() => onDateHover(day)}
          onMouseLeave={() => onDateHover(null)}
          disabled={!isCurrentMonth}
          className={`
            relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center
            text-sm md:text-base transition-all duration-150
            ${textColor}
            ${isCurrentMonth ? 'cursor-pointer hover:bg-gray-100' : 'cursor-default'}
            ${isStart || isEnd ? 'rounded-full z-10' : ''}
          `}
        >
          {/* Start/End Circle */}
          {(isStart || isEnd) && (
            <motion.div
              layoutId={isStart ? 'range-start' : undefined}
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: accentColor }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            />
          )}

          {/* Today Indicator */}
          {isToday && !isStart && !isEnd && isCurrentMonth && (
            <div 
              className="absolute inset-0 rounded-full border-2"
              style={{ borderColor: accentColor }}
            />
          )}

          <span className="relative z-10">{format(day, 'd')}</span>
        </button>

        {/* Holiday Tooltip on hover */}
        {holiday && isCurrentMonth && hoveredDate && isSameDay(day, hoveredDate) && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded whitespace-nowrap shadow-lg"
          >
            {holiday.name}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
          </motion.div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="p-4 md:p-6">
      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-1 mb-3">
        {dayHeaders.map((day, index) => {
          const isSaturday = index === 5;
          const isSunday = index === 6;
          return (
            <div
              key={day}
              className={`
                text-center text-xs font-semibold py-2
                ${isSaturday ? 'text-blue-500' : isSunday ? 'text-red-500' : 'text-gray-500'}
              `}
            >
              {day}
            </div>
          );
        })}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => renderDay(day, index))}
      </div>
    </div>
  );
};

export default CalendarGrid;
