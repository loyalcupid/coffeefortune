import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CardId, Mood } from './types';

interface AppState {
  mood: Mood | null;
  selectedCard: CardId | null;
  setMood: (mood: Mood) => void;
  setSelectedCard: (card: CardId) => void;
  reset: () => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [mood, setMood] = useState<Mood | null>(null);
  const [selectedCard, setSelectedCard] = useState<CardId | null>(null);

  const reset = () => {
    setMood(null);
    setSelectedCard(null);
  };

  return (
    <AppContext.Provider value={{ mood, setMood, selectedCard, setSelectedCard, reset }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
