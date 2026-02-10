function OverlayNaehrstoffe({ sichtbar, titel, naehrstoffe, onSchliessen }) {
  if (!sichtbar || !naehrstoffe) return null;

  const { kcal, eiweiss, kohlenhydrate, fett } = naehrstoffe;

  return (
    <div
      className="overlay sichtbar"
      id="overlayNaehrstoffe"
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
          <div className="naehrstoffe-grid">
            <div className="naehrstoff-karte">
              <span className="wert">{kcal}</span>
              <span className="label">kcal (pro Portion)</span>
            </div>
            <div className="naehrstoff-karte">
              <span className="wert">{eiweiss} g</span>
              <span className="label">Eiweiß</span>
            </div>
            <div className="naehrstoff-karte">
              <span className="wert">{kohlenhydrate} g</span>
              <span className="label">Kohlenhydrate</span>
            </div>
            <div className="naehrstoff-karte">
              <span className="wert">{fett} g</span>
              <span className="label">Fett</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverlayNaehrstoffe;
