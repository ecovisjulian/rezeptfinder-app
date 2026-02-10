function OverlayRezept({ sichtbar, titel, text, onSchliessen }) {
  if (!sichtbar) return null;

  return (
    <div
      className="overlay sichtbar"
      id="overlayRezept"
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
          <div className="rezept-text">{text}</div>
        </div>
      </div>
    </div>
  );
}

export default OverlayRezept;
