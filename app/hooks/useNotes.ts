'use client';

import { useState, useEffect, useCallback } from 'react';
import { Note } from '../types';
import { generateId } from '../utils/dateUtils';
import { noteColors } from '../utils/constants';

const STORAGE_KEY = 'wall-calendar-notes';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          setNotes(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse stored notes', e);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }
  }, [notes, isLoaded]);

  const addNote = useCallback((content: string, dateRange: { start: string; end: string } | null) => {
    const newNote: Note = {
      id: generateId(),
      content,
      dateRange,
      createdAt: new Date().toISOString(),
      color: noteColors[Math.floor(Math.random() * noteColors.length)],
    };
    setNotes(prev => [newNote, ...prev]);
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, content: string) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, content } : note
    ));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  }, []);

  const updateNoteColor = useCallback((id: string, color: string) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, color } : note
    ));
  }, []);

  const getNotesForDateRange = useCallback((start: string, end: string) => {
    return notes.filter(note => {
      if (!note.dateRange) return false;
      return note.dateRange.start === start && note.dateRange.end === end;
    });
  }, [notes]);

  const getGeneralNotes = useCallback(() => {
    return notes.filter(note => !note.dateRange);
  }, [notes]);

  return {
    notes,
    isLoaded,
    addNote,
    updateNote,
    deleteNote,
    updateNoteColor,
    getNotesForDateRange,
    getGeneralNotes,
  };
};
