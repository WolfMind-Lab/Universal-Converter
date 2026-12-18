# Correzione pubblicazione GitHub Pages

Questa cartella contiene il progetto con il workflow GitHub Actions mancante.

## Pubblicazione corretta

1. Nel repository `wolfmind-lab.github.io`, carica/sostituisci i file e le cartelle di questo progetto nella root. Non caricare la cartella contenitore `Universal-Converter-main`: carica il suo CONTENUTO.
2. Verifica che il file `.github/workflows/deploy.yml` sia presente nel repository.
3. Apri **Settings → Pages** e imposta **Source: GitHub Actions**.
4. Apri **Actions** e controlla `Deploy Universal Converter to GitHub Pages`.
5. Attendi che sia verde sia il job `build` sia il job `deploy`.
6. Apri `https://wolfmind-lab.github.io/` in Safari e fai un aggiornamento forzato/ricarica.

## Perché prima appariva bianco

Il progetto è React + TypeScript + Vite. Il suo `index.html` punta a `/src/main.tsx`, che è codice sorgente e non può essere eseguito direttamente da GitHub Pages. Vite deve prima generare i file statici compilati in `dist/`. Nell'archivio ricevuto mancava il workflow `.github/workflows` che eseguisse questa compilazione e pubblicasse `dist`.

## Importante

GitHub Pages ospita solo il frontend statico. Il backend Fastify e le conversioni che richiedono FFmpeg, LibreOffice o ImageMagick non diventano disponibili automaticamente: vanno pubblicati su un server separato e collegati con un URL API. Per il momento prova prima che l'interfaccia si apra.
