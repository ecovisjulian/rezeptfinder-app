import { useState } from 'react';

const KATEGORIE_LABELS = { fruehstueck: 'Frühstück', hauptspeise: 'Hauptspeise', dessert: 'Dessert', snack: 'Snack' };
const SUB_LABELS = { fisch: 'Fisch', fleisch: 'Fleisch', nudeln: 'Nudeln', vegetarisch: 'Vegetarisch' };

function VerwaltenSection({ rezepte, onAddRezept, onRemoveRezept, sichtbar }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('fisch');
  const [bild, setBild] = useState('');
  const [zutaten, setZutaten] = useState('');
  const [rezeptText, setRezeptText] = useState('');
  const [kcal, setKcal] = useState('');
  const [eiweiss, setEiweiss] = useState('');
  const [kohlenhydrate, setKohlenhydrate] = useState('');
  const [fett, setFett] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const sub = category === 'hauptspeise' ? subcategory : null;
    const id = 'c' + Date.now();
    const neu = {
      id,
      name: name.trim(),
      category,
      subcategory: sub,
      bild: bild.trim(),
      zutaten: zutaten.trim() || undefined,
      rezept: rezeptText.trim(),
      naehrstoffe: {
        kcal: parseInt(kcal, 10) || 0,
        eiweiss: parseInt(eiweiss, 10) || 0,
        kohlenhydrate: parseInt(kohlenhydrate, 10) || 0,
        fett: parseInt(fett, 10) || 0,
      },
      custom: true,
    };
    onAddRezept(neu);
    setName('');
    setCategory('');
    setSubcategory('fisch');
    setBild('');
    setZutaten('');
    setRezeptText('');
    setKcal('');
    setEiweiss('');
    setKohlenhydrate('');
    setFett('');
  };

  if (!sichtbar) return null;

  return (
    <section className="sektion verwalten-sektion sichtbar">
      <h2>Rezepte hinzufügen & löschen</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-gruppe">
          <label htmlFor="addName">Name des Gerichts</label>
          <input
            type="text"
            id="addName"
            required
            placeholder="z. B. Gemüsepfanne"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-gruppe">
          <label htmlFor="addKategorie">Kategorie</label>
          <select
            id="addKategorie"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Bitte wählen</option>
            <option value="fruehstueck">Frühstück</option>
            <option value="hauptspeise">Hauptspeise</option>
            <option value="dessert">Dessert</option>
            <option value="snack">Snack</option>
          </select>
        </div>
        <div className={`form-gruppe unterkategorie-feld ${category === 'hauptspeise' ? 'sichtbar' : ''}`}>
          <label htmlFor="addSubkategorie">Art der Hauptspeise</label>
          <select
            id="addSubkategorie"
            value={subcategory}
            onChange={(e) => setSubcategory(e.target.value)}
          >
            <option value="fisch">Fisch</option>
            <option value="fleisch">Fleisch</option>
            <option value="nudeln">Nudeln</option>
            <option value="vegetarisch">Vegetarisch</option>
          </select>
        </div>
        <div className="form-gruppe">
          <label htmlFor="addBild">Bild-URL</label>
          <input
            type="url"
            id="addBild"
            required
            placeholder="https://..."
            value={bild}
            onChange={(e) => setBild(e.target.value)}
          />
        </div>
        <div className="form-gruppe">
          <label htmlFor="addZutaten">Zutaten (eigenständig)</label>
          <textarea
            id="addZutaten"
            placeholder={'z. B. Zutaten (2 Portionen):\n• 200 g Nudeln\n• 100 g Sahne'}
            value={zutaten}
            onChange={(e) => setZutaten(e.target.value)}
            rows={5}
          />
          <span className="form-hinweis">Wird unter „Zutaten“ beim Gericht angezeigt. Optional – sonst wird aus dem Rezepttext abgeleitet.</span>
        </div>
        <div className="form-gruppe">
          <label htmlFor="addRezept">Rezept / Zubereitung</label>
          <textarea
            id="addRezept"
            required
            placeholder="Zubereitung und Anleitung..."
            value={rezeptText}
            onChange={(e) => setRezeptText(e.target.value)}
          />
        </div>
        <div className="form-gruppe">
          <label>Nährstoffe (pro Portion)</label>
          <div className="naehrstoffe-input-grid">
            <input
              type="number"
              placeholder="kcal"
              min="0"
              value={kcal}
              onChange={(e) => setKcal(e.target.value)}
            />
            <input
              type="number"
              placeholder="Eiweiß (g)"
              min="0"
              value={eiweiss}
              onChange={(e) => setEiweiss(e.target.value)}
            />
            <input
              type="number"
              placeholder="Kohlenhydrate (g)"
              min="0"
              value={kohlenhydrate}
              onChange={(e) => setKohlenhydrate(e.target.value)}
            />
            <input
              type="number"
              placeholder="Fett (g)"
              min="0"
              value={fett}
              onChange={(e) => setFett(e.target.value)}
            />
          </div>
        </div>
        <button type="submit" className="btn-senden">Rezept speichern</button>
      </form>
      <div className="rezept-liste">
        <h3>Alle Rezepte (Beispiel & eigene – alle löschbar)</h3>
        <div>
          {rezepte.length === 0 ? (
            <p className="keine-rezepte">Keine Rezepte vorhanden. Füge oben ein neues hinzu.</p>
          ) : (
            rezepte.map((r) => {
              const cat = KATEGORIE_LABELS[r.category] || r.category;
              const sub = r.subcategory ? ' · ' + (SUB_LABELS[r.subcategory] || r.subcategory) : '';
              return (
                <div key={r.id} className="rezept-liste-item">
                  <span>
                    {r.name}
                    <span className="kategorie-badge">{cat}{sub}</span>
                  </span>
                  <button
                    type="button"
                    className="btn-loeschen"
                    onClick={() => onRemoveRezept(r.id)}
                  >
                    Löschen
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}

export default VerwaltenSection;
