import { useState, useCallback, useMemo } from 'react';
import Nav from './components/Nav';
import StartSection from './components/StartSection';
import GerichtSection from './components/GerichtSection';
import VerwaltenSection from './components/VerwaltenSection';
import EssensplanSection from './components/EssensplanSection';
import KontaktSection from './components/KontaktSection';
import UeberUnsSection from './components/UeberUnsSection';
import OverlayRezept from './components/OverlayRezept';
import OverlayZutaten from './components/OverlayZutaten';
import OverlayNaehrstoffe from './components/OverlayNaehrstoffe';
import { useRezepte } from './hooks/useRezepte';
import './App.css';

function App() {
  const { rezepte, addRezept, removeRezept } = useRezepte();
  const [seite, setSeite] = useState('start');
  const [gewaehlteKategorie, setGewaehlteKategorie] = useState(null);
  const [gewaehlteSubkategorie, setGewaehlteSubkategorie] = useState(null);
  const [aktuellesGericht, setAktuellesGericht] = useState(null);
  const [overlayRezept, setOverlayRezept] = useState(false);
  const [overlayZutaten, setOverlayZutaten] = useState(false);
  const [overlayNaehrstoffe, setOverlayNaehrstoffe] = useState(false);
  const [overlayGericht, setOverlayGericht] = useState(null);

  const gefilterteRezepte = useMemo(() => {
    return rezepte.filter((r) => {
      if (gewaehlteKategorie && r.category !== gewaehlteKategorie) return false;
      if (gewaehlteKategorie === 'hauptspeise' && gewaehlteSubkategorie && r.subcategory !== gewaehlteSubkategorie) return false;
      return true;
    });
  }, [rezepte, gewaehlteKategorie, gewaehlteSubkategorie]);

  const zufaelligesGericht = useCallback(() => {
    const liste = gewaehlteKategorie ? gefilterteRezepte : rezepte;
    if (liste.length === 0) return null;
    return liste[Math.floor(Math.random() * liste.length)];
  }, [gewaehlteKategorie, gefilterteRezepte, rezepte]);

  const gerichtLaden = useCallback(() => {
    let kategorie = gewaehlteKategorie;
    if (!kategorie && rezepte.length > 0) kategorie = 'hauptspeise';
    const gericht = zufaelligesGericht();
    setAktuellesGericht(gericht);
  }, [gewaehlteKategorie, zufaelligesGericht, rezepte.length]);

  const handleSeiteWechsel = useCallback((neueSeite) => {
    setSeite(neueSeite === 'start' ? 'start' : neueSeite);
  }, []);

  const handleStart = useCallback(() => {
    if (!gewaehlteKategorie) setGewaehlteKategorie('hauptspeise');
    setTimeout(() => {
      setGewaehlteKategorie((k) => k || 'hauptspeise');
      setSeite('gericht');
    }, 0);
  }, [gewaehlteKategorie]);

  // Wenn wir zur Gericht-Seite wechseln, muss gerichtLaden mit aktuellem Stand laufen
  const handleStartClick = useCallback(() => {
    const k = gewaehlteKategorie || 'hauptspeise';
    setGewaehlteKategorie(k);
    const liste = k ? rezepte.filter((r) => {
      if (r.category !== k) return false;
      if (k === 'hauptspeise' && gewaehlteSubkategorie && r.subcategory !== gewaehlteSubkategorie) return false;
      return true;
    }) : rezepte;
    const gericht = liste.length > 0 ? liste[Math.floor(Math.random() * liste.length)] : null;
    setAktuellesGericht(gericht);
    setSeite('gericht');
  }, [gewaehlteKategorie, gewaehlteSubkategorie, rezepte]);

  const handleWeiter = useCallback(() => {
    gerichtLaden();
  }, [gerichtLaden]);

  return (
    <>
      <Nav aktiveSeite={seite} onSeiteWechsel={handleSeiteWechsel} />
      <div className="container">
        {seite === 'start' && (
          <StartSection
            gewaehlteKategorie={gewaehlteKategorie}
            gewaehlteSubkategorie={gewaehlteSubkategorie}
            onKategorieAendern={setGewaehlteKategorie}
            onSubkategorieAendern={setGewaehlteSubkategorie}
            onStart={handleStartClick}
          />
        )}
        {seite === 'gericht' && (
          <GerichtSection
            gericht={aktuellesGericht}
            onRezept={() => setOverlayRezept(true)}
            onZutaten={() => setOverlayZutaten(true)}
            onNaehrstoffe={() => aktuellesGericht?.naehrstoffe && setOverlayNaehrstoffe(true)}
            onWeiter={handleWeiter}
          />
        )}
        {seite === 'verwalten' && (
          <VerwaltenSection
            rezepte={rezepte}
            onAddRezept={addRezept}
            onRemoveRezept={removeRezept}
            sichtbar
          />
        )}
        {seite === 'essensplan' && (
          <EssensplanSection
            rezepte={rezepte}
            sichtbar
            onRezeptAnzeigen={(gericht) => {
              setOverlayGericht(gericht);
              setOverlayRezept(true);
            }}
          />
        )}
        {seite === 'kontakt' && <KontaktSection sichtbar />}
        {seite === 'ueber-uns' && <UeberUnsSection sichtbar />}
      </div>

      <OverlayRezept
        sichtbar={overlayRezept}
        titel={(overlayGericht || aktuellesGericht)?.name ?? 'Rezept'}
        text={(overlayGericht || aktuellesGericht)?.rezept ?? ''}
        onSchliessen={() => { setOverlayRezept(false); setOverlayGericht(null); }}
      />
      <OverlayZutaten
        sichtbar={overlayZutaten}
        titel={(overlayGericht || aktuellesGericht) ? `Zutaten – ${(overlayGericht || aktuellesGericht).name}` : 'Zutaten'}
        zutaten={(overlayGericht || aktuellesGericht)?.zutaten}
        rezeptText={(overlayGericht || aktuellesGericht)?.rezept ?? ''}
        onSchliessen={() => setOverlayZutaten(false)}
      />
      <OverlayNaehrstoffe
        sichtbar={overlayNaehrstoffe}
        titel={(overlayGericht || aktuellesGericht) ? `Nährstoffe – ${(overlayGericht || aktuellesGericht).name}` : 'Nährstoffe'}
        naehrstoffe={(overlayGericht || aktuellesGericht)?.naehrstoffe}
        onSchliessen={() => setOverlayNaehrstoffe(false)}
      />
    </>
  );
}

export default App;
