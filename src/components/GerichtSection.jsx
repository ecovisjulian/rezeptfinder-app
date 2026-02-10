function GerichtSection({ gericht, onRezept, onZutaten, onNaehrstoffe, onWeiter }) {
  if (!gericht) {
    return (
      <section className="sektion">
        <div className="gericht-karte">
          <h2 className="gericht-name">Kein Rezept in dieser Kategorie.</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="sektion">
      <div className="gericht-karte">
        <div className="gericht-bild-wrap">
          <img className="gericht-bild" src={gericht.bild} alt={gericht.name} />
        </div>
        <h2 className="gericht-name">{gericht.name}</h2>
        <div className="gericht-aktionen">
          <button type="button" className="aktion-btn rezept" onClick={onRezept}>
            Rezept
          </button>
          <button type="button" className="aktion-btn zutaten" onClick={onZutaten}>
            Zutaten
          </button>
          <button type="button" className="aktion-btn naehrstoffe" onClick={onNaehrstoffe}>
            Nährstoffe
          </button>
        </div>
      </div>
      <div className="btn-weiter-wrap">
        <button type="button" className="btn-weiter" onClick={onWeiter}>
          Nächstes Gericht
        </button>
      </div>
    </section>
  );
}

export default GerichtSection;
