import { useState, useCallback } from 'react';
import { defaultRezepte, SPEICHER_KEY, DELETED_DEFAULTS_KEY } from '../data/defaultRezepte';

function deletedDefaultsLaden() {
  try {
    const raw = localStorage.getItem(DELETED_DEFAULTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [];
}

function rezepteAusStorage(customListe, deletedIds) {
  const aktiveDefault = defaultRezepte.filter((r) => !deletedIds.includes(r.id));
  return [...aktiveDefault, ...(customListe || [])];
}

export function useRezepte() {
  const [deletedDefaultIds, setDeletedDefaultIds] = useState(deletedDefaultsLaden);
  const [customRezepte, setCustomRezepte] = useState(() => {
    try {
      const raw = localStorage.getItem(SPEICHER_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  });

  const rezepte = rezepteAusStorage(customRezepte, deletedDefaultIds);

  const addRezept = useCallback((neu) => {
    setCustomRezepte((prev) => {
      const neuListe = [...prev, neu];
      localStorage.setItem(SPEICHER_KEY, JSON.stringify(neuListe));
      return neuListe;
    });
  }, []);

  const removeRezept = useCallback((id) => {
    if (id.startsWith('d')) {
      setDeletedDefaultIds((prev) => {
        const neu = [...prev, id];
        localStorage.setItem(DELETED_DEFAULTS_KEY, JSON.stringify(neu));
        return neu;
      });
    } else {
      setCustomRezepte((prev) => {
        const neuListe = prev.filter((r) => r.id !== id);
        localStorage.setItem(SPEICHER_KEY, JSON.stringify(neuListe));
        return neuListe;
      });
    }
  }, []);

  return { rezepte, addRezept, removeRezept };
}
