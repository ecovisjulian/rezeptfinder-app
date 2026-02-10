# GitHub Pages – einmalig einrichten

Das Projekt ist **bereits fertig** für GitHub Pages (Build, Workflow, Base-URL). Du musst nur noch **einmal** diese Schritte machen.

---

## Schritt 1: Git installieren (falls noch nicht)

1. Gehe zu **https://git-scm.com/download/win**
2. Lade die Windows-Version herunter und installiere sie (Standard-Einstellungen reichen).
3. **Terminal/CMD neu starten** oder Cursor neu öffnen, damit `git` erkannt wird.

---

## Schritt 2: Repo auf GitHub anlegen (ca. 1 Minute)

1. Einloggen auf **https://github.com**
2. Oben rechts auf **„+“** klicken → **„New repository“**
3. Eintragen:
   - **Repository name:** `rezeptfinder-app` (genau so, dann passt die URL)
   - **Public**
   - **NICHT** „Add a README“ oder „Add .gitignore“ anhaken – Repo soll leer sein
4. Auf **„Create repository“** klicken.

Du siehst danach eine Seite mit Befehlen. **Die brauchst du für Schritt 3.**

---

## Schritt 3: Projekt hochladen (im Ordner rezeptfinder-app)

**Cursor:** Terminal öffnen (Strg + ö) und sicherstellen, dass du im Ordner `rezeptfinder-app` bist (dort wo `package.json` liegt).

Dann diese Befehle **der Reihe nach** ausführen (deinen GitHub-Benutzernamen einsetzen):

```bash
git init
git add .
git commit -m "Rezeptfinder App"
git branch -M main
git remote add origin https://github.com/DEIN-GITHUB-USERNAME/rezeptfinder-app.git
git push -u origin main
```

Bei `git push` wirst du nach deinen **GitHub-Zugangsdaten** gefragt (Benutzername + Passwort oder **Personal Access Token**).  
Wenn du 2FA nutzt, musst du ein **Token** verwenden: GitHub → Settings → Developer settings → Personal access tokens → Token erzeugen und als Passwort eintragen.

---

## Schritt 4: GitHub Pages aktivieren

1. Im **Repository** auf GitHub oben auf **„Settings“** klicken
2. Links **„Pages“** wählen
3. Bei **„Source“** (Build and deployment) **„GitHub Actions“** auswählen – nicht „Deploy from a branch“

Fertig. Der Workflow startet beim ersten Push automatisch. Nach 1–2 Minuten findest du die App unter:

**https://DEIN-GITHUB-USERNAME.github.io/rezeptfinder-app/**

(Der Link steht auch unter **Settings → Pages**.)

---

## Wenn dein Repo einen anderen Namen hat

Wenn du das Repo z. B. `RecipeGenerator` nennst:

1. In **vite.config.js** die Zeile `base: '/rezeptfinder-app/'` zu `base: '/RecipeGenerator/'` ändern
2. Bei `git remote add origin` die URL mit deinem Repo-Namen verwenden
3. Die App ist dann unter **https://DEIN-USERNAME.github.io/RecipeGenerator/** erreichbar
