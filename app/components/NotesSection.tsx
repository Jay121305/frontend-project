'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit3, Check, X } from 'lucide-react';
import { Note, DateRange } from '../types';
import { noteColors } from '../utils/constants';
import { format } from '../utils/dateUtils';

interface NotesSectionProps {
  notes: Note[];
  selectedRange: DateRange;
  onAddNote: (content: string, dateRange: { start: string; end: string } | null) => void;
  onUpdateNote: (id: string, content: string) => void;
  onDeleteNote: (id: string) => void;
  onUpdateNoteColor: (id: string, color: string) => void;
  accentColor: string;
}

const NotesSection: React.FC<NotesSectionProps> = ({
  notes,
  selectedRange,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onUpdateNoteColor,
  accentColor,
}) => {
  const [newNote, setNewNote] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    const dateRange = selectedRange.start && selectedRange.end
      ? {
          start: format(selectedRange.start, 'yyyy-MM-dd'),
          end: format(selectedRange.end, 'yyyy-MM-dd'),
        }
      : null;

    onAddNote(newNote.trim(), dateRange);
    setNewNote('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddNote();
    }
  };

  const startEditing = (note: Note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const saveEdit = () => {
    if (editingId && editContent.trim()) {
      onUpdateNote(editingId, editContent.trim());
    }
    setEditingId(null);
    setEditContent('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  // Generate lines for lined paper effect
  const lines = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Notes Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-700 tracking-wide">Notes</h2>
      </div>

      {/* Lined Paper Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Lines */}
        <div className="absolute inset-0 pt-2">
          {lines.map((i) => (
            <div
              key={i}
              className="h-7 border-b border-gray-200"
            />
          ))}
        </div>

        {/* Notes Content */}
        <div className="relative z-10 p-3 space-y-1 overflow-y-auto max-h-[300px] md:max-h-[280px]">
          <AnimatePresence>
            {notes.slice(0, 5).map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ delay: index * 0.05 }}
                className="group relative"
              >
                {editingId === note.id ? (
                  <div className="flex items-center gap-1">
                    <input
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="flex-1 text-sm py-1 px-1 bg-yellow-50 border-b border-yellow-300 outline-none"
                      autoFocus
                    />
                    <button
                      onClick={cancelEdit}
                      className="p-1 text-gray-400 hover:text-gray-600"
                    >
                      <X size={14} />
                    </button>
                    <button
                      onClick={saveEdit}
                      className="p-1 text-green-500 hover:text-green-600"
                    >
                      <Check size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 py-0.5">
                    <span 
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                      style={{ backgroundColor: note.color || accentColor }}
                    />
                    <p className="flex-1 text-sm text-gray-700 leading-relaxed line-clamp-2">
                      {note.content}
                    </p>
                    <div className="opacity-0 group-hover:opacity-100 flex gap-0.5 transition-opacity">
                      <button
                        onClick={() => startEditing(note)}
                        className="p-1 text-gray-400 hover:text-gray-600"
                      >
                        <Edit3 size={12} />
                      </button>
                      <button
                        onClick={() => onDeleteNote(note.id)}
                        className="p-1 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {notes.length === 0 && (
            <p className="text-xs text-gray-400 italic py-2">
              Click on the lines to add notes...
            </p>
          )}

          {notes.length > 5 && (
            <p className="text-xs text-gray-400 mt-2">
              +{notes.length - 5} more notes
            </p>
          )}
        </div>
      </div>

      {/* Quick Add Input */}
      <div className="px-3 py-2 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center gap-2">
          <input
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add note..."
            className="flex-1 text-sm py-1.5 px-2 border border-gray-200 rounded bg-white focus:outline-none focus:border-blue-400 placeholder-gray-400"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddNote}
            disabled={!newNote.trim()}
            className="p-1.5 rounded text-white disabled:opacity-40 transition-opacity"
            style={{ backgroundColor: accentColor }}
          >
            <Plus size={16} />
          </motion.button>
        </div>
        
        {/* Color Selector */}
        {notes.length > 0 && (
          <div className="flex gap-1 mt-2">
            {noteColors.slice(0, 6).map((color) => (
              <button
                key={color}
                onClick={() => {
                  const lastNote = notes[notes.length - 1];
                  if (lastNote) onUpdateNoteColor(lastNote.id, color);
                }}
                className="w-4 h-4 rounded-full border border-gray-200 hover:scale-110 transition-transform"
                style={{ backgroundColor: color }}
                title="Change last note color"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesSection;
