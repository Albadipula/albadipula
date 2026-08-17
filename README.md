# Alba di Pula — Web App / PWA

Prima versione del progetto per la guida digitale degli ospiti.

## File
- `index.html` — struttura dell'app
- `styles.css` — grafica responsive
- `app.js` — contenuti, navigazione e funzioni
- `manifest.webmanifest` — installazione come app
- `sw.js` — supporto offline/cache
- `icon.svg` — icona

## Come provarla
Per la navigazione completa è consigliato avviare un piccolo server locale, non aprire direttamente `index.html`.

Con Python:
`python -m http.server 8000`

Poi aprire:
`http://localhost:8000`

## Personalizzazione
In cima a `app.js` sono presenti i dati principali:
- Wi-Fi
- password
- codice Keybox
- orario check-out
- telefono di Mauro
- ricerca mappa

## Prossima fase
1. Sostituire le immagini demo con foto reali.
2. Inserire telefono/WhatsApp reali.
3. Inserire indirizzo preciso.
4. Aggiungere i veri consigli di Pula.
5. Pubblicare online.
6. Generare il QR code definitivo.
7. Aggiungere un pannello amministratore per modificare i contenuti senza toccare il codice.
