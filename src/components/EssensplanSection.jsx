import { useMemo } from 'react';
import { useEssensplan, ESSENSZEITEN } from '../hooks/useEssensplan';

const KATEGORIE_ORDER = ['fruehstueck', 'hauptspeise', 'dessert', 'snack'];
const KATEGORIE_LABELS = {
  fruehstueck: 'Frühstück',
  hauptspeise: 'Hauptspeise',
  dessert: 'Dessert',
  snack: 'Snack',
};

function EssensplanSection({ rezepte, sichtbar, onRezeptAnzeigen }) {
  const { plan, WOCHENTAGE, setSlot, wocheZufaellig, planLeeren } = useEssensplan();

  const rezepteNachKategorie = useMemo(() => {
    const sortiert = [...rezepte].sort(
      (a, b) => KATEGORIE_ORDER.indexOf(a.category) - KATEGORIE_ORDER.indexOf(b.category)
    );
    const gruppen = {};
    for (const id of KATEGORIE_ORDER) gruppen[id] = [];
    for (const r of sortiert) {
      if (gruppen[r.category]) gruppen[r.category].push(r);
    }
    return gruppen;
  }, [rezepte]);

  if (!sichtbar) return null;

  const rezeptById = Object.fromEntries(rezepte.map((r) => [r.id, r]));

  return (
    <section className="sektion essensplan-sektion sichtbar">
      <h2>Essensplan für die Woche</h2>
      <p className="essensplan-intro">
        Pro Tag: Frühstück, Mittag, Abendessen und Snack zuweisen – oder die ganze Woche zufällig füllen. Der Plan wird lokal gespeichert.
      </p>
      <div className="essensplan-aktionen">
        <button type="button" className="btn-essensplan btn-fill" onClick={() => wocheZufaellig(rezepte)} disabled={rezepte.length === 0}>
          Gesamte Woche zufällig füllen
        </button>
        <button type="button" className="btn-essensplan btn-clear" onClick={planLeeren}>
          Plan leeren
        </button>
      </div>
      <ul className="essensplan-liste">
        {WOCHENTAGE.map((tagName, tagIndex) => (
          <li key={tagIndex} className="essensplan-tag">
            <span className="essensplan-tag-name">{tagName}</span>
            <div className="essensplan-tag-mahlzeiten">
              {ESSENSZEITEN.map((essen, essenIndex) => {
                const rezeptId = plan[tagIndex]?.[essenIndex] ?? null;
                const rezept = rezeptId ? rezeptById[rezeptId] : null;
                return (
                  <div key={essen.id} className="essensplan-slot">
                    <span className="essensplan-slot-label">{essen.label}</span>
                    <div className="essensplan-slot-inhalt">
                      <select
                        value={rezeptId || ''}
                        onChange={(e) => setSlot(tagIndex, essenIndex, e.target.value || null)}
                        className="essensplan-select"
                        aria-label={`${essen.label} am ${tagName}`}
                      >
                        <option value="">– Keins –</option>
                        {KATEGORIE_ORDER.map((katId) => {
                          const liste = rezepteNachKategorie[katId] || [];
                          if (liste.length === 0) return null;
                          return (
                            <optgroup key={katId} label={KATEGORIE_LABELS[katId]}>
                              {liste.map((r) => (
                                <option key={r.id} value={r.id}>
                                  {r.name}
                                </option>
                              ))}
                            </optgroup>
                          );
                        })}
                      </select>
                      {rezept && (
                        <button
                          type="button"
                          className="btn-rezept-anzeigen"
                          onClick={() => onRezeptAnzeigen(rezept)}
                          title="Rezept anzeigen"
                        >
                          Rezept
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default EssensplanSection;
