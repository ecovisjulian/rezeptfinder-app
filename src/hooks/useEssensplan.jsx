import { useState, useCallback, useEffect } from 'react';

const ESSENSPLAN_KEY = 'rezeptfinder_essensplan';
const WOCHENTAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

export const ESSENSZEITEN = [
  { id: 'fruehstueck', label: 'Frühstück' },
  { id: 'mittag', label: 'Mittag' },
  { id: 'abendessen', label: 'Abendessen' },
  { id: 'snack', label: 'Snack' },
];

// Pro Mahlzeit: welche Kategorie(n) zufällig gewählt werden
const KATEGORIE_PRO_SLOT = ['fruehstueck', 'hauptspeise', 'hauptspeise', 'snack'];
// Abendessen kann auch Dessert sein
const KATEGORIE_ABENDESSEN = ['hauptspeise', 'dessert'];

const LEERER_TAG = [null, null, null, null];
const LEERER_PLAN = () => [...Array(7)].map(() => [...LEERER_TAG]);

function planLaden() {
  try {
    const raw = localStorage.getItem(ESSENSPLAN_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr) && arr.length === 7) {
        // Migration: altes Format (7 IDs) → neues Format (7 × 4)
        return arr.map((cell) =>
          Array.isArray(cell) && cell.length === 4
            ? [...cell]
            : [cell, null, null, null]
        );
      }
    }
  } catch (e) {}
  return LEERER_PLAN();
}

export function useEssensplan() {
  const [plan, setPlan] = useState(planLaden);

  useEffect(() => {
    localStorage.setItem(ESSENSPLAN_KEY, JSON.stringify(plan));
  }, [plan]);

  const setSlot = useCallback((tagIndex, essensIndex, rezeptId) => {
    setPlan((prev) => {
      const next = prev.map((tag, i) => (i === tagIndex ? [...tag] : tag));
      next[tagIndex][essensIndex] = rezeptId;
      return next;
    });
  }, []);

  const wocheZufaellig = useCallback((rezepte) => {
    if (!rezepte || rezepte.length === 0) return;
    setPlan(() =>
      [...Array(7)].map(() =>
        [...Array(4)].map((_, essenIndex) => {
          const kategorien = essenIndex === 2 ? KATEGORIE_ABENDESSEN : [KATEGORIE_PRO_SLOT[essenIndex]];
          const passend = rezepte.filter((r) => kategorien.includes(r.category));
          const liste = passend.length > 0 ? passend : rezepte;
          return liste[Math.floor(Math.random() * liste.length)].id;
        })
      )
    );
  }, []);

  const planLeeren = useCallback(() => {
    setPlan(LEERER_PLAN());
  }, []);

  return { plan, WOCHENTAGE, ESSENSZEITEN, setSlot, wocheZufaellig, planLeeren };
}
