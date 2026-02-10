function OverlayZutaten({ sichtbar, titel, zutaten, rezeptText, onSchliessen }) {
  if (!sichtbar) return null;

  // Eigenständige Zutaten nutzen, sonst aus Rezepttext ableiten (erster Block)
  const zutatenText =
    (zutaten && zutaten.trim()) ||
    (rezeptText ? (rezeptText.split('\n\n')[0] || rezeptText).trim() : '');

  return (
    <div
      className="overlay sichtbar"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && onSchliessen()}
    >
      <div className="overlay-inhalt">
        <div className="overlay-header">
          <h3>{titel}</h3>
          <button
            type="button"
            className="overlay-schliessen"
            aria-label="Schließen"
            onClick={onSchliessen}
          >
            &times;
          </button>
        </div>
        <div className="overlay-body">
          <div className="zutaten-text rezept-text">{zutatenText || 'Keine Zutaten angegeben.'}</div>
        </div>
      </div>
    </div>
  );
}

export default OverlayZutaten;
