'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar, RotateCcw } from 'lucide-react';
import { DateRange } from '../types';
import { monthImages, monthNames } from '../utils/constants';
import { navigateMonth, isSameDay } from '../utils/dateUtils';
import { useNotes } from '../hooks/useNotes';
import CalendarGrid from './CalendarGrid';
import NotesSection from './NotesSection';

const WallCalendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedRange, setSelectedRange] = useState<DateRange>({ start: null, end: null });
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');

  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    updateNoteColor,
  } = useNotes();

  const monthIndex = currentDate.getMonth();
  const year = currentDate.getFullYear();
  const monthImage = monthImages[monthIndex];
  const accentColor = '#2196F3';

  const handleNavigate = useCallback((direction: 'prev' | 'next') => {
    if (isFlipping) return;
    setFlipDirection(direction);
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentDate(prev => navigateMonth(prev, direction));
      setTimeout(() => setIsFlipping(false), 50);
    }, 300);
  }, [isFlipping]);

  const handleDateClick = useCallback((date: Date) => {
    setSelectedRange(prev => {
      if (!prev.start) {
        return { start: date, end: null };
      }
      
      if (!prev.end) {
        if (isSameDay(date, prev.start)) {
          return { start: date, end: date };
        }
        return { start: prev.start, end: date };
      }
      
      return { start: date, end: null };
    });
  }, []);

  const handleDateHover = useCallback((date: Date | null) => {
    setHoveredDate(date);
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedRange({ start: null, end: null });
  }, []);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          handleNavigate('prev');
          break;
        case 'ArrowRight':
          handleNavigate('next');
          break;
        case 't':
        case 'T':
          goToToday();
          break;
        case 'Escape':
          if (selectedRange.start) {
            handleClearSelection();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNavigate, selectedRange, handleClearSelection, goToToday]);

  // Generate spiral rings
  const spiralRings = Array.from({ length: 15 }, (_, i) => i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-300 via-gray-200 to-gray-300 p-4 md:p-8 lg:p-12 flex items-center justify-center">
      {/* Background texture */}
      <div className="fixed inset-0 opacity-30 pointer-events-none" 
           style={{ 
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
           }} 
      />

      <div className="w-full max-w-[520px] relative z-10">
        {/* Calendar Container */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative"
          style={{ perspective: '1200px' }}
        >
          {/* Wall Hook */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 z-30">
            <div className="relative">
              {/* Hook ring */}
              <div className="w-10 h-10 border-4 border-gray-600 rounded-full bg-transparent shadow-lg" 
                   style={{ background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 50%, #374151 100%)' }}>
                <div className="absolute inset-1 rounded-full bg-gray-300" />
              </div>
              {/* Hook connector */}
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-1.5 h-5 bg-gradient-to-b from-gray-500 to-gray-600 rounded-b shadow" />
            </div>
          </div>

          {/* Spiral Binding */}
          <div className="absolute -top-2 left-0 right-0 flex justify-around px-2 z-20">
            {spiralRings.map((i) => (
              <div 
                key={i} 
                className="w-4 h-4 rounded-full relative"
                style={{
                  background: 'linear-gradient(145deg, #a1a1aa, #71717a)',
                  boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.15)'
                }}
              >
                <div 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                  style={{ background: 'linear-gradient(to bottom, #d4d4d4, #a3a3a3)' }}
                />
              </div>
            ))}
          </div>

          {/* Main Calendar Paper */}
          <div 
            className="bg-white rounded-sm overflow-hidden pt-5 relative"
            style={{
              boxShadow: `
                0 4px 6px -1px rgba(0, 0, 0, 0.1),
                0 10px 20px -5px rgba(0, 0, 0, 0.15),
                0 25px 50px -12px rgba(0, 0, 0, 0.2),
                0 0 0 1px rgba(0, 0, 0, 0.05)
              `
            }}
          >
            {/* Image Section with Geometric Accent */}
            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
              <AnimatePresence mode="wait">
                <motion.div
                  key={monthIndex}
                  initial={{ 
                    rotateY: flipDirection === 'next' ? -90 : 90,
                    opacity: 0,
                    scale: 0.95
                  }}
                  animate={{ 
                    rotateY: 0,
                    opacity: 1,
                    scale: 1
                  }}
                  exit={{ 
                    rotateY: flipDirection === 'next' ? 90 : -90,
                    opacity: 0,
                    scale: 0.95
                  }}
                  transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute inset-0"
                  style={{ transformStyle: 'preserve-3d', backfaceVisibility: 'hidden' }}
                >
                  {/* Hero Image */}
                  <img
                    src={monthImage.url}
                    alt={monthImage.alt}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />

                  {/* Geometric Blue Accent - Bottom Left Triangle */}
                  <svg 
                    className="absolute bottom-0 left-0 w-full h-full pointer-events-none"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <polygon 
                      points="0,55 45,100 0,100" 
                      fill={accentColor}
                      opacity="0.95"
                    />
                  </svg>

                  {/* Geometric Blue Accent - Bottom Right */}
                  <svg 
                    className="absolute bottom-0 right-0 w-full h-full pointer-events-none"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <polygon 
                      points="55,100 100,60 100,100" 
                      fill={accentColor}
                      opacity="0.9"
                    />
                  </svg>

                  {/* Year and Month Text */}
                  <div className="absolute bottom-4 right-5 text-right z-10">
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-xl font-light tracking-widest text-white drop-shadow-lg"
                    >
                      {year}
                    </motion.div>
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase drop-shadow-lg"
                      style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
                    >
                      {monthNames[monthIndex]}
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <motion.button
                whileHover={{ scale: 1.1, x: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavigate('prev')}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white/95 hover:bg-white rounded-full shadow-xl transition-all z-20 backdrop-blur-sm"
                aria-label="Previous month"
              >
                <ChevronLeft size={26} className="text-gray-700" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, x: 2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavigate('next')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white/95 hover:bg-white rounded-full shadow-xl transition-all z-20 backdrop-blur-sm"
                aria-label="Next month"
              >
                <ChevronRight size={26} className="text-gray-700" />
              </motion.button>

              {/* Today Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={goToToday}
                className="absolute top-3 left-3 px-3 py-1.5 bg-white/90 hover:bg-white rounded-full shadow-lg text-xs font-medium text-gray-700 flex items-center gap-1.5 z-20 backdrop-blur-sm"
              >
                <Calendar size={14} />
                Today
              </motion.button>
            </div>

            {/* Bottom Section: Notes + Calendar Grid */}
            <div className="flex flex-col md:flex-row min-h-[320px]">
              {/* Notes Section - Left Side */}
              <div className="md:w-[32%] border-r border-gray-100 order-2 md:order-1">
                <NotesSection
                  notes={notes}
                  selectedRange={selectedRange}
                  onAddNote={addNote}
                  onUpdateNote={updateNote}
                  onDeleteNote={deleteNote}
                  onUpdateNoteColor={updateNoteColor}
                  accentColor={accentColor}
                />
              </div>

              {/* Calendar Grid - Right Side */}
              <div className="md:w-[68%] order-1 md:order-2">
                <CalendarGrid
                  currentDate={currentDate}
                  selectedRange={selectedRange}
                  onDateClick={handleDateClick}
                  onDateHover={handleDateHover}
                  hoveredDate={hoveredDate}
                  accentColor={accentColor}
                />
              </div>
            </div>

            {/* Selection Info Bar */}
            <AnimatePresence>
              {selectedRange.start && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-gray-100 overflow-hidden"
                >
                  <div className="px-4 py-2.5 bg-gradient-to-r from-blue-50 to-blue-100/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                      <span className="text-sm text-blue-700 font-medium">
                        {selectedRange.end 
                          ? `${selectedRange.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} → ${selectedRange.end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
                          : `${selectedRange.start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} (select end date)`
                        }
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClearSelection}
                      className="flex items-center gap-1 text-xs px-2.5 py-1 bg-white hover:bg-blue-50 text-blue-600 rounded-full border border-blue-200 transition-colors shadow-sm"
                    >
                      <RotateCcw size={12} />
                      Clear
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Paper edge shadow effect */}
          <div 
            className="absolute -bottom-3 left-3 right-3 h-6 rounded-b-sm"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.08), transparent)',
              filter: 'blur(4px)'
            }}
          />
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center text-xs text-gray-500 space-y-1"
        >
          <p className="font-medium">Interactive Wall Calendar</p>
          <p className="text-gray-400">
            ← → Navigate months • T Today • Click dates to select range • ESC Clear
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default WallCalendar;
