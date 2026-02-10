# Rezeptfinder kostenlos deployen

Die App ist eine statische React/Vite-App und kann auf folgenden Diensten **kostenlos** gehostet werden.

---

## 1. Vercel (sehr einfach, empfohlen)

1. **Projekt auf GitHub hochladen** (falls noch nicht geschehen):
   - Auf [github.com](https://github.com) ein neues Repository anlegen
   - Im Ordner `rezeptfinder-app`:  
     `git init` → `git add .` → `git commit -m "Initial"` → Repository als `origin` hinzufügen → `git push`

2. **Bei Vercel anmelden**: [vercel.com](https://vercel.com) → „Sign Up“ mit GitHub

3. **Neues Projekt**: „Add New“ → „Project“ → dein GitHub-Repo `rezeptfinder-app` auswählen

4. **Einstellungen** (meist schon richtig):
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (oder leer)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

5. **Deploy** klicken. Fertig – du bekommst eine URL wie `rezeptfinder-app-xxx.vercel.app`.

**Hinweis:** Bei jedem `git push` wird automatisch neu deployed.

---

## 2. Netlify

1. **Projekt auf GitHub** (wie oben).

2. **Bei Netlify anmelden**: [netlify.com](https://netlify.com) → „Sign up“ mit GitHub.

3. **Neues Site:** „Add new site“ → „Import an existing project“ → „GitHub“ → Repo wählen.

4. **Build-Einstellungen:**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

5. **Deploy** starten. Du erhältst eine URL wie `random-name-123.netlify.app`.

---

## 3. GitHub Pages (bereits vorbereitet)

Im Projekt sind bereits eingerichtet:
- **`vite.config.js`** mit `base: '/rezeptfinder-app/'` (für die richtige URL)
- **`.github/workflows/deploy-pages.yml`** – baut die App und deployed sie bei jedem Push

### So gehst du vor

1. **Repository auf GitHub anlegen**
   - [github.com/new](https://github.com/new)
   - Name z. B. **rezeptfinder-app** (wenn du einen anderen Namen wählst, musst du `base` in `vite.config.js` anpassen, z. B. `base: '/dein-repo-name/'`).

2. **Projekt pushen**
   - Im Ordner `rezeptfinder-app` (wo `package.json` liegt):
   ```bash
   git init
   git add .
   git commit -m "Rezeptfinder App"
   git branch -M main
   git remote add origin https://github.com/DEIN-USERNAME/rezeptfinder-app.git
   git push -u origin main
   ```

3. **GitHub Pages aktivieren**
   - Im Repo: **Settings** → **Pages**
   - Bei **Source**: **GitHub Actions** auswählen (nicht „Deploy from a branch“).

4. **Ersten Deploy auslösen**
   - Beim ersten Push läuft der Workflow unter **Actions** automatisch.
   - Falls dein Standard-Branch **master** heißt: In `.github/workflows/deploy-pages.yml` bei `branches:` statt `[main]` z. B. `[main, master]` eintragen oder auf `[master]` umstellen.

**Fertig.** Die App ist erreichbar unter:
**`https://DEIN-USERNAME.github.io/rezeptfinder-app/`**

---

## Wichtiger Hinweis

**localStorage:** Deine hinzugefügten Rezepte und der Essensplan werden nur im **Browser** gespeichert. Jeder Nutzer / jedes Gerät hat seinen eigenen Stand. Es gibt keinen Server und keine Datenbank – das ist bei allen oben genannten Hosting-Optionen so und für diese App so vorgesehen.

---

## Kurzvergleich

| Dienst        | Kostenlos | Automatisches Deploy bei Git | Einfachheit |
|---------------|-----------|------------------------------|-------------|
| **Vercel**    | Ja        | Ja                           | ⭐⭐⭐        |
| **Netlify**   | Ja        | Ja                           | ⭐⭐⭐        |
| **GitHub Pages** | Ja     | Mit GitHub Action            | ⭐⭐         |

Empfehlung: **Vercel** oder **Netlify** – beide brauchen kaum Konfiguration und sind für Vite/React optimiert.
