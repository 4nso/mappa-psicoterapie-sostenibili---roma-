# Mappa dei servizi psicologici a prezzi calmierati - Roma

Sito di una sola pagina: mappa di Roma con i servizi segnati come pallini colorati.

## File
- `index.html` - la pagina (non serve toccarla)
- `luoghi.js` - **categorie della leggenda e luoghi sulla mappa: si modifica solo questo**

## Aggiungere un luogo
1. Apri `luoghi.js` su GitHub e clicca sulla matita (Edit).
2. Copia un blocco `{ ... },`, incollalo sotto e cambia i dati.
3. Coordinate: su Google Maps, clic destro sul punto, poi clicca sui numeri per copiarli (primo = `lat`, secondo = `lng`).
4. "Commit changes". Dopo circa un minuto il sito è aggiornato.

## Aggiungere una categoria
In `CATEGORIE` aggiungi una riga con `id`, `nome` e `colore` (es. `"#e76f51"`).
Poi nei luoghi usa quell'`id` nel campo `categoria`.
