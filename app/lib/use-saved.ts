'use client';

import { useState, useEffect, useCallback } from 'react';

import { useEmbed } from './embed-context';

type SavedItem = {
  type: string;
  name: string;
};

export function useSaved() {
  const [saved, setSaved] = useState<SavedItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const { isEmbed, sendMessage } = useEmbed();

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('mkt_favorites');
      if (stored) {
        setSaved(JSON.parse(stored));
      }
    } catch {
      // ignore errors
    }
    setLoaded(true);
  }, []);

  const toggleSaved = (type: string, name: string) => {
    setSaved((prev) => {
      const exists = prev.some((f) => f.type === type && f.name === name);
      const newSaved = exists
        ? prev.filter((f) => !(f.type === type && f.name === name))
        : [...prev, { type, name }];

      // send data to extension
      if (isEmbed) {
        sendMessage('marketplace:favorite:toggle', {
          id: name,
          type,
          isFavorited: !exists,
        });
      }

      try {
        window.localStorage.setItem('mkt_favorites', JSON.stringify(newSaved));
      } catch {
        // ignore errors
      }

      return newSaved;
    });
  };

  const isSaved = useCallback(
    (type: string, name: string) => {
      return saved.some((f) => f.type === type && f.name === name);
    },
    [saved],
  );

  return {
    saved,
    toggleSaved,
    isSaved,
    loaded,
  };
}
