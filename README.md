# Convertitore Universale — Web + Windows

Starter applicativo modulare con frontend React/Vite, API Fastify e shell desktop Tauri 2.

## Requisiti
- Node.js 20+
- Per il motore server: FFmpeg, ImageMagick, LibreOffice e (per ZIP) `zip` installati e disponibili nel PATH.
- Per il pacchetto Windows: Rust toolchain e dipendenze Tauri 2.

## Avvio Web
```bash
npm install
npm run dev
```
Frontend: http://localhost:5173

In un terminale separato:
```bash
npm run server
```
API: http://localhost:8787/api/health

Il proxy `/api` per lo sviluppo è già configurato in `vite.config.ts`. In produzione pubblicare frontend e API dietro lo stesso reverse proxy oppure impostare un endpoint API dedicato.

## Windows (Tauri)
```bash
npm install
npm run tauri dev
```
Per il pacchetto di distribuzione: `npm run tauri build`.

## Motori e compatibilità
- Browser: immagini PNG/JPEG/WEBP/BMP e conversioni testuali semplici; CSV↔JSON e JSON formatting.
- Server: adapter iniziali FFmpeg (audio/video), ImageMagick (immagini), LibreOffice (documenti) e ZIP/TAR.
- Il catalogo è più ampio degli adapter attualmente implementati: l'interfaccia segnala l'errore quando manca un convertitore specifico.

## Limiti importanti
Non esiste una conversione universale 1:1: alcune trasformazioni perdono funzioni, animazioni, livelli, formule, macro o metadati. RAW/HEIC, OCR, PDF complessi, archivi protetti, conversioni e-book e formati proprietari richiedono adapter aggiuntivi e test dedicati. Prima di un uso pubblico servono autenticazione, rate limiting, antivirus, quote, storage temporaneo isolato, cancellazione automatica e hardening del server.

## Sicurezza
L'API è un prototipo tecnico: non esporla direttamente a Internet senza limiti di dimensione/tempo, sandbox dei processi, scansione malware, controllo MIME reale, gestione degli errori, protezione DoS e policy di cancellazione. I file vengono scritti in una directory temporanea e rimossi al termine della richiesta.
