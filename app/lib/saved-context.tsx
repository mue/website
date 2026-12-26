'use client';

import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

import { useSaved } from './use-saved';

type SavedContextType = {
  saved: Array<{ type: string; name: string }>;
  toggleSaved: (type: string, name: string) => void;
  isSaved: (type: string, name: string) => boolean;
  loaded: boolean;
};

const SavedContext = createContext<SavedContextType | undefined>(undefined);

export function SavedProvider({ children }: { children: ReactNode }) {
  const savedData = useSaved();

  return <SavedContext.Provider value={savedData}>{children}</SavedContext.Provider>;
}

export function useSavedContext() {
  const context = useContext(SavedContext);

  if (context === undefined) {
    throw new Error('useSavedContext must be used within a SavedProvider');
  }

  return context;
}
