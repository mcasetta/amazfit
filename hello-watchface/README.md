# Hello Watchface

Primo **quadrante** Zepp OS per **Amazfit Balance 2 XT**: prova minima di creazione e
installazione di un quadrante.

- appId: `23482` · API level: 2.1 · schermo: round 480x480
- Stato: ✅ funziona sull'orologio · 📱 da provare con lo schermo sempre attivo

## Cosa fa

- Ora (cifre in immagini, disegnate dal sistema), visibile anche con lo schermo sempre attivo
- Data con giorno della settimana (`en-US` / `it-IT`) e batteria
- Tocco sull'icona in basso: apre **Cartelle** (`public/folders`, va installata)

## Struttura

```
app.json                      manifest (appType watchface, modulo watchface)
watchface/index.js            quadrante
watchface/index.r.layout.js   coordinate per schermo round
watchface/i18n/*.po           giorni della settimana
lib/tap.js                    tocco distinto dallo swipe
assets/default.r/             cifre, icona Cartelle, anteprima (icon.png 324x324)
```

Immagini generate da `make-watchface-assets.ps1` (repo privato, `scripts/`).

## Comandi

```powershell
zeus dev       # simulatore (scegliere "Amazfit Balance 2")
zeus preview   # QR per installarlo (scegliere "Amazfit Balance 2 XT")
```
