# Pubblicazione su GitHub Pages — Universal Converter

Repository di destinazione: `WolfMind-Lab/Universal-Converter`

URL pubblico del sito (GitHub Pages, repository di progetto):

`https://wolfmind-lab.github.io/Universal-Converter/`

> Non usare `https://wolfmind-lab.github.io/` per questo repository: quello è l'URL del sito principale dell'account e corrisponde a un eventuale repository separato chiamato `wolfmind-lab.github.io`.

## File inclusi in questa correzione

- `vite.config.ts`: usa `/Universal-Converter/` solo durante la build su GitHub Actions e `/` in sviluppo locale/desktop.
- `.github/workflows/deploy.yml`: installa le dipendenze, esegue `npm run build` e pubblica `dist` su GitHub Pages.
- `public/.nojekyll`: evita che GitHub Pages applichi le regole Jekyll ai file pubblicati.

## Pubblicazione

1. Estrai lo ZIP sul computer.
2. Apri la cartella `Universal-Converter-main` estratta.
3. Carica **il contenuto** della cartella nella root del repository `WolfMind-Lab/Universal-Converter`, mantenendo le cartelle (`src`, `server`, `src-tauri`, `.github`, `public`). Non caricare la cartella contenitore `Universal-Converter-main` come sottocartella.
4. Conferma il commit sul branch `main`.
5. Nel repository GitHub apri `Settings` → `Pages`.
6. In `Build and deployment` imposta `Source` su `GitHub Actions`.
7. Apri `Actions` e attendi che `Deploy Universal Converter to GitHub Pages` termini con esito verde sia per `build` sia per `deploy`.
8. Apri `https://wolfmind-lab.github.io/Universal-Converter/` da Safari su iPhone.

Se il workflow fallisce, apri `Actions` → esecuzione rossa → job `build` e consulta la prima riga rossa dei log. Non continuare a cambiare file a caso: l'errore del log identifica la causa successiva.

## Test locale

Richiede Node.js 20 o superiore:

```bash
npm install
npm run dev
```

Per verificare la build:

```bash
npm run build
npm run preview
```

## Limiti funzionali attuali

Questa correzione risolve la struttura di build e pubblicazione del frontend. GitHub Pages ospita solo file statici: non esegue il server Fastify né installa FFmpeg, LibreOffice o ImageMagick. La modalità `Tramite server` richiede un backend pubblicato separatamente e un URL API configurato. La modalità locale funziona soltanto per le conversioni implementate in `src/converters.ts`; il catalogo dei formati non equivale a supporto di conversione universale.
