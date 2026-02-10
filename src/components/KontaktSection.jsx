function KontaktSection({ sichtbar }) {
  if (!sichtbar) return null;

  return (
    <section className="sektion kontakt-sektion sichtbar">
      <h2>Kontakt</h2>
      <p>Du hast Fragen, Anregungen oder möchtest ein Rezept vorschlagen? Melde dich gern bei uns.</p>
      <p><strong>E-Mail:</strong> <a href="mailto:kontakt@rezeptfinder.de">kontakt@rezeptfinder.de</a></p>
      <p>Wir antworten in der Regel innerhalb von 1–2 Werktagen.</p>
    </section>
  );
}

export default KontaktSection;
