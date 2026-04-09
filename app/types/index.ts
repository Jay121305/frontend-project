export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  content: string;
  dateRange: {
    start: string;
    end: string;
  } | null;
  createdAt: string;
  color: string;
}

export interface MonthImage {
  url: string;
  alt: string;
  photographer: string;
  theme: 'light' | 'dark';
  accentColor: string;
}

export interface Holiday {
  date: string;
  name: string;
  type: 'public' | 'observance' | 'special';
}

export type Theme = 'light' | 'dark' | 'auto';

export type ViewMode = 'month' | 'year';
