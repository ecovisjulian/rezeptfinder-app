function StartSection({
  gewaehlteKategorie,
  gewaehlteSubkategorie,
  onKategorieAendern,
  onSubkategorieAendern,
  onStart,
}) {
  const kategorien = [
    { id: 'fruehstueck', label: 'Frühstück' },
    { id: 'hauptspeise', label: 'Hauptspeise' },
    { id: 'dessert', label: 'Dessert' },
    { id: 'snack', label: 'Snack' },
  ];
  const unterkategorien = [
    { id: 'fisch', label: 'Fisch' },
    { id: 'fleisch', label: 'Fleisch' },
    { id: 'nudeln', label: 'Nudeln' },
    { id: 'vegetarisch', label: 'Vegetarisch' },
  ];

  return (
    <section className="sektion willkommen-sektion sichtbar">
      <div className="willkommen-hero">
        <img
          src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
          alt="Küche mit frischen Zutaten"
          className="willkommen-bild"
        />
        <div className="willkommen-hero-overlay" />
      </div>
      <div className="willkommen">
        <h1>Herzlich willkommen beim Rezeptfinder</h1>
        <p className="untertitel">Wähle eine Kategorie und starte – dein zufälliges Gericht wartet.</p>
        <div className="kategorie-auswahl">
          <p>Kategorie wählen</p>
          <div className="kategorie-buttons">
            {kategorien.map((k) => (
              <button
                key={k.id}
                type="button"
                className={`kategorie-btn ${gewaehlteKategorie === k.id ? 'aktiv' : ''}`}
                data-kategorie={k.id}
                onClick={() => onKategorieAendern(k.id)}
              >
                {k.label}
              </button>
            ))}
          </div>
          <div className={`unterkategorie-wrap ${gewaehlteKategorie === 'hauptspeise' ? 'sichtbar' : ''}`}>
            <p>Art der Hauptspeise</p>
            <div className="kategorie-buttons">
              {unterkategorien.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className={`kategorie-btn unter-btn ${gewaehlteSubkategorie === u.id ? 'aktiv' : ''}`}
                  data-sub={u.id}
                  onClick={() => onSubkategorieAendern(u.id)}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <button type="button" className="btn-start" onClick={onStart}>
          Jetzt starten
        </button>
      </div>
    </section>
  );
}

export default StartSection;
