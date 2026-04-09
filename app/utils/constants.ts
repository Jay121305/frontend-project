import { MonthImage, Holiday } from '../types';

export const monthImages: Record<number, MonthImage> = {
  0: {
    url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    alt: 'Mountain climber in winter',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  1: {
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    alt: 'Majestic mountain peaks',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  2: {
    url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80',
    alt: 'Starry mountain night',
    photographer: 'Unsplash',
    theme: 'dark',
    accentColor: '#2196F3',
  },
  3: {
    url: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80',
    alt: 'Snow-capped mountain sunrise',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  4: {
    url: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80',
    alt: 'Alpine meadow spring',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  5: {
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    alt: 'Mountain lake reflection',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  6: {
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
    alt: 'Misty mountain valley',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  7: {
    url: 'https://images.unsplash.com/photo-1434394354979-a235cd36269d?w=800&q=80',
    alt: 'Summer hiking trail',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  8: {
    url: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80',
    alt: 'Autumn mountain colors',
    photographer: 'Unsplash',
    theme: 'light',
    accentColor: '#2196F3',
  },
  9: {
    url: 'https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?w=800&q=80',
    alt: 'Fall forest mountains',
    photographer: 'Unsplash',
    theme: 'dark',
    accentColor: '#2196F3',
  },
  10: {
    url: 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80',
    alt: 'Late autumn peaks',
    photographer: 'Unsplash',
    theme: 'dark',
    accentColor: '#2196F3',
  },
  11: {
    url: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800&q=80',
    alt: 'Winter mountain landscape',
    photographer: 'Unsplash',
    theme: 'dark',
    accentColor: '#2196F3',
  },
};

export const holidays2024: Holiday[] = [
  { date: '2024-01-01', name: "New Year's Day", type: 'public' },
  { date: '2024-01-15', name: 'Martin Luther King Jr. Day', type: 'public' },
  { date: '2024-02-14', name: "Valentine's Day", type: 'observance' },
  { date: '2024-02-19', name: "Presidents' Day", type: 'public' },
  { date: '2024-03-17', name: "St. Patrick's Day", type: 'observance' },
  { date: '2024-03-31', name: 'Easter Sunday', type: 'observance' },
  { date: '2024-04-01', name: 'April Fools Day', type: 'special' },
  { date: '2024-05-12', name: "Mother's Day", type: 'observance' },
  { date: '2024-05-27', name: 'Memorial Day', type: 'public' },
  { date: '2024-06-16', name: "Father's Day", type: 'observance' },
  { date: '2024-06-19', name: 'Juneteenth', type: 'public' },
  { date: '2024-07-04', name: 'Independence Day', type: 'public' },
  { date: '2024-09-02', name: 'Labor Day', type: 'public' },
  { date: '2024-10-14', name: 'Columbus Day', type: 'public' },
  { date: '2024-10-31', name: 'Halloween', type: 'observance' },
  { date: '2024-11-11', name: 'Veterans Day', type: 'public' },
  { date: '2024-11-28', name: 'Thanksgiving Day', type: 'public' },
  { date: '2024-12-24', name: 'Christmas Eve', type: 'observance' },
  { date: '2024-12-25', name: 'Christmas Day', type: 'public' },
  { date: '2024-12-31', name: "New Year's Eve", type: 'observance' },
];

export const holidays2025: Holiday[] = [
  { date: '2025-01-01', name: "New Year's Day", type: 'public' },
  { date: '2025-01-20', name: 'Martin Luther King Jr. Day', type: 'public' },
  { date: '2025-02-14', name: "Valentine's Day", type: 'observance' },
  { date: '2025-02-17', name: "Presidents' Day", type: 'public' },
  { date: '2025-03-17', name: "St. Patrick's Day", type: 'observance' },
  { date: '2025-04-20', name: 'Easter Sunday', type: 'observance' },
  { date: '2025-05-11', name: "Mother's Day", type: 'observance' },
  { date: '2025-05-26', name: 'Memorial Day', type: 'public' },
  { date: '2025-06-15', name: "Father's Day", type: 'observance' },
  { date: '2025-06-19', name: 'Juneteenth', type: 'public' },
  { date: '2025-07-04', name: 'Independence Day', type: 'public' },
  { date: '2025-09-01', name: 'Labor Day', type: 'public' },
  { date: '2025-10-13', name: 'Columbus Day', type: 'public' },
  { date: '2025-10-31', name: 'Halloween', type: 'observance' },
  { date: '2025-11-11', name: 'Veterans Day', type: 'public' },
  { date: '2025-11-27', name: 'Thanksgiving Day', type: 'public' },
  { date: '2025-12-24', name: 'Christmas Eve', type: 'observance' },
  { date: '2025-12-25', name: 'Christmas Day', type: 'public' },
  { date: '2025-12-31', name: "New Year's Eve", type: 'observance' },
];

export const holidays2026: Holiday[] = [
  { date: '2026-01-01', name: "New Year's Day", type: 'public' },
  { date: '2026-01-19', name: 'Martin Luther King Jr. Day', type: 'public' },
  { date: '2026-02-14', name: "Valentine's Day", type: 'observance' },
  { date: '2026-02-16', name: "Presidents' Day", type: 'public' },
  { date: '2026-03-17', name: "St. Patrick's Day", type: 'observance' },
  { date: '2026-04-05', name: 'Easter Sunday', type: 'observance' },
  { date: '2026-04-08', name: 'Today', type: 'special' },
  { date: '2026-05-10', name: "Mother's Day", type: 'observance' },
  { date: '2026-05-25', name: 'Memorial Day', type: 'public' },
  { date: '2026-06-21', name: "Father's Day", type: 'observance' },
  { date: '2026-06-19', name: 'Juneteenth', type: 'public' },
  { date: '2026-07-04', name: 'Independence Day', type: 'public' },
  { date: '2026-09-07', name: 'Labor Day', type: 'public' },
  { date: '2026-10-12', name: 'Columbus Day', type: 'public' },
  { date: '2026-10-31', name: 'Halloween', type: 'observance' },
  { date: '2026-11-11', name: 'Veterans Day', type: 'public' },
  { date: '2026-11-26', name: 'Thanksgiving Day', type: 'public' },
  { date: '2026-12-24', name: 'Christmas Eve', type: 'observance' },
  { date: '2026-12-25', name: 'Christmas Day', type: 'public' },
  { date: '2026-12-31', name: "New Year's Eve", type: 'observance' },
];

export const allHolidays = [...holidays2024, ...holidays2025, ...holidays2026];

export const noteColors = [
  '#fef3c7', // amber
  '#dbeafe', // blue
  '#dcfce7', // green
  '#fce7f3', // pink
  '#f3e8ff', // purple
  '#fed7aa', // orange
  '#e0f2fe', // sky
  '#fecaca', // red
];

export const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const dayNamesShort = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
