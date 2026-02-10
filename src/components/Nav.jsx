function Nav({ aktiveSeite, onSeiteWechsel }) {
  const links = [
    { seite: 'start', label: 'Start' },
    { seite: 'verwalten', label: 'Rezepte verwalten' },
    { seite: 'essensplan', label: 'Essensplan' },
    { seite: 'kontakt', label: 'Kontakt' },
    { seite: 'ueber-uns', label: 'Über uns' },
  ];
  const isStartAktiv = aktiveSeite === 'start' || aktiveSeite === 'gericht';

  return (
    <nav className="nav" aria-label="Hauptnavigation">
      {links.map(({ seite, label }) => (
        <button
          key={seite}
          type="button"
          className={`nav-link ${(seite === 'start' ? isStartAktiv : aktiveSeite === seite) ? 'aktiv' : ''}`}
          data-seite={seite}
          onClick={() => onSeiteWechsel(seite === 'start' ? 'start' : seite)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

export default Nav;
