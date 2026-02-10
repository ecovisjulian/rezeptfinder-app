function UeberUnsSection({ sichtbar }) {
  if (!sichtbar) return null;

  return (
    <section className="sektion ueber-uns-sektion sichtbar">
      <h2>Über uns</h2>
      <p>
        <strong>Was ist der Rezeptfinder?</strong><br />
        Der Rezeptfinder ist eine kleine Webseite, mit der du täglich ein zufälliges Gericht auswählen kannst – nach Kategorie (Frühstück, Hauptspeise, Dessert, Snack). Zu jedem Gericht gibt es ein Rezept und Nährstoffangaben. Du kannst auch eigene Rezepte hinzufügen und wieder löschen.
      </p>
      <h3>Wer hat die Webseite entwickelt?</h3>
      <p>
        Die Webseite wurde im Rahmen eines Projekts entwickelt. Technisch basiert sie auf HTML, CSS und JavaScript und läuft vollständig im Browser – deine hinzugefügten Rezepte werden lokal auf deinem Gerät gespeichert.
      </p>
      <h3>Wie kannst du dich bei uns melden?</h3>
      <p>
        Über die Seite <strong>Kontakt</strong> in der Navigation findest du unsere E-Mail-Adresse. Schreib uns bei Fragen, Wünschen oder Feedback – wir freuen uns darauf.
      </p>
    </section>
  );
}

export default UeberUnsSection;
