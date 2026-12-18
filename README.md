# Universal Converter — Web + Windows

Starter modulare con frontend React/Vite, API Fastify e shell desktop Tauri 2.

## Web locale

Requisiti: Node.js 20+

```bash
npm install
npm run dev
```

Frontend: `http://localhost:5173`

In un terminale separato, per avviare l'API:

```bash
npm run server
```

API health: `http://localhost:8787/api/health`

## GitHub Pages

Il repository `WolfMind-Lab/Universal-Converter` è un repository di progetto. L'indirizzo Pages previsto è:

`https://wolfmind-lab.github.io/Universal-Converter/`

Il workflow `.github/workflows/deploy.yml` compila il frontend e pubblica `dist`. In GitHub, aprire `Settings → Pages` e selezionare `GitHub Actions` come Source. Consultare `README-GITHUB-PAGES.md` per la procedura completa.

## Windows (Tauri)

```bash
npm install
npm run tauri dev
```

Per creare il pacchetto desktop:

```bash
npm run tauri build
```

Sono necessari Rust e i prerequisiti Tauri 2 per Windows.

## Motori e compatibilità attuali

- Browser: immagini PNG/JPEG/WEBP/BMP e conversioni testuali semplici; CSV↔JSON e formattazione JSON.
- Server: adapter iniziali FFmpeg (audio/video), ImageMagick (immagini), LibreOffice (documenti) e ZIP/TAR.
- Il catalogo è più ampio degli adapter implementati: non tutti gli accoppiamenti formato-origine/formato-destinazione sono supportati.

## Backend

GitHub Pages pubblica solo il frontend statico. L'API Fastify deve essere ospitata separatamente e collegata tramite URL API. Per un'esposizione pubblica servono autenticazione, rate limiting, antivirus, quote, storage temporaneo isolato, cancellazione automatica e hardening del server.
