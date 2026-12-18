# Pubblicazione su GitHub Pages (iPhone e Web)

Questa versione include una GitHub Action che compila React/Vite e pubblica la cartella `dist`.

## Passaggi
1. Carica il contenuto di questa cartella nella **root** del repository che pubblica `https://wolfmind-lab.github.io/`.
2. Fai commit e push sul branch `main`.
3. Nel repository apri **Settings → Pages**.
4. In **Build and deployment → Source**, seleziona **GitHub Actions**.
5. Apri **Actions** e attendi che `Deploy Universal Converter to GitHub Pages` termini con esito verde.
6. Riapri `https://wolfmind-lab.github.io/` in Safari. Se vedi ancora la vecchia pagina, aggiorna e prova una scheda privata.

## Nota importante
GitHub Pages pubblica solo il frontend statico. Le conversioni che richiedono FFmpeg, LibreOffice, ImageMagick o l'API Fastify non funzionano su Pages da sole: per quelle serve pubblicare anche il backend su un hosting/server separato e configurare l'URL API. La modalità locale funziona soltanto per i formati effettivamente supportati dal browser.
