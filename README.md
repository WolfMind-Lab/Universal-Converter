# Convertitore Universale — Web + Windows

Starter applicativo modulare con frontend React/Vite, API Fastify e shell desktop Tauri 2.

## IMPORTANTE: come visualizzare l'app su Windows

Non aprire `index.html` con un doppio clic: questo progetto usa React e Vite e deve essere avviato tramite Node.js.

1. Installa **Node.js 20 o superiore**: https://nodejs.org/
2. Estrai tutto lo ZIP in una cartella normale (non avviare i file dentro lo ZIP).
3. Fai doppio clic su **`AVVIA-WINDOWS.bat`**.
4. Attendi l'installazione iniziale e l'apertura del browser su `http://localhost:5173`.
5. Lascia aperte le due finestre del terminale: una esegue l'interfaccia, l'altra l'API.

Se Windows mostra un avviso, verifica che il file provenga dallo ZIP scaricato da te e consenti l'esecuzione.

## Avvio manuale / Web

Requisiti: Node.js 20+.

```bash
npm install
```

Terminale 1 — interfaccia:
```bash
npm run dev
```

Terminale 2 — API:
```bash
npm run server
```

Apri http://localhost:5173. L'API di sviluppo risponde su http://localhost:8787/api/health.

## Windows desktop (Tauri)

Requisiti aggiuntivi: Rust toolchain, Microsoft C++ Build Tools e dipendenze Tauri 2 per Windows.

```bash
npm install
npm run tauri dev
```

Per creare il pacchetto di distribuzione:
```bash
npm run tauri build
```

## Motori e compatibilità

- Browser: immagini PNG/JPEG/WEBP/BMP e conversioni testuali semplici; CSV↔JSON e formattazione JSON.
- Server: adapter iniziali FFmpeg (audio/video), ImageMagick (immagini), LibreOffice (documenti) e ZIP/TAR.
- Il catalogo è più ampio degli adapter attualmente implementati: la presenza di un formato nel catalogo non garantisce che ogni coppia sorgente/destinazione sia convertibile.

Per il motore server installare e rendere disponibili nel PATH: FFmpeg, ImageMagick, LibreOffice e `zip` (per ZIP). La modalità locale nel browser non richiede questi programmi, ma supporta solo le conversioni implementate in `src/converters.ts`.

## Limiti importanti

Non esiste una conversione universale 1:1: alcune trasformazioni perdono funzioni, animazioni, livelli, formule, macro o metadati. RAW/HEIC, OCR, PDF complessi, archivi protetti, conversioni e-book e formati proprietari richiedono adapter aggiuntivi e test dedicati. Prima di un uso pubblico servono autenticazione, rate limiting, antivirus, quote, storage temporaneo isolato, cancellazione automatica e hardening del server.

## Sicurezza

L'API è un prototipo tecnico: non esporla direttamente a Internet senza limiti di dimensione/tempo, sandbox dei processi, scansione malware, controllo MIME reale, gestione degli errori, protezione DoS e policy di cancellazione. I file vengono scritti in una directory temporanea e rimossi al termine della richiesta.
