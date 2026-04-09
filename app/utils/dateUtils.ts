import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  format,
  addMonths,
  subMonths,
  isAfter,
  isBefore,
  addDays,
  getDay,
} from 'date-fns';
import { DateRange, Holiday } from '../types';
import { allHolidays } from './constants';

export const getCalendarDays = (date: Date): Date[] => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
};

// Get calendar days starting from Monday (like reference image)
export const getCalendarDaysMonday = (date: Date): Date[] => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  
  // Start from Monday (weekStartsOn: 1)
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
};

export const isInDateRange = (day: Date, range: DateRange): boolean => {
  if (!range.start || !range.end) return false;
  
  const start = isBefore(range.start, range.end) ? range.start : range.end;
  const end = isAfter(range.start, range.end) ? range.start : range.end;
  
  return isWithinInterval(day, { start, end });
};

export const isRangeStart = (day: Date, range: DateRange): boolean => {
  if (!range.start || !range.end) return false;
  const start = isBefore(range.start, range.end) ? range.start : range.end;
  return isSameDay(day, start);
};

export const isRangeEnd = (day: Date, range: DateRange): boolean => {
  if (!range.start || !range.end) return false;
  const end = isAfter(range.start, range.end) ? range.start : range.end;
  return isSameDay(day, end);
};

export const formatDateRange = (range: DateRange): string => {
  if (!range.start) return '';
  if (!range.end || isSameDay(range.start, range.end)) {
    return format(range.start, 'MMM d, yyyy');
  }
  
  const start = isBefore(range.start, range.end) ? range.start : range.end;
  const end = isAfter(range.start, range.end) ? range.start : range.end;
  
  if (isSameMonth(start, end)) {
    return `${format(start, 'MMM d')} - ${format(end, 'd, yyyy')}`;
  }
  return `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`;
};

export const getHolidayForDate = (date: Date): Holiday | undefined => {
  const dateStr = format(date, 'yyyy-MM-dd');
  return allHolidays.find(h => h.date === dateStr);
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const getMonthYearString = (date: Date): string => {
  return format(date, 'MMMM yyyy');
};

export const navigateMonth = (date: Date, direction: 'prev' | 'next'): Date => {
  return direction === 'next' ? addMonths(date, 1) : subMonths(date, 1);
};

export { isSameMonth, isSameDay, format, addMonths, subMonths, isBefore, isAfter };
