// =====================================================================
//  QUESTO È L'UNICO FILE CHE DOVETE MODIFICARE
// =====================================================================


// ---------- CATEGORIE (compaiono nella leggenda) ----------
// Per aggiungere una categoria: copia la riga, incollala sotto
// e cambia id (una parola senza spazi), nome e colore.
const CATEGORIE = [
  { id: "psicologia", nome: "Servizi psicologici e psicoterapeuti", colore: "#2a9d8f" },
];


// ---------- LUOGHI (i pallini sulla mappa) ----------
// Per aggiungere un posto: copia un blocco da { a }, incollalo sotto
// (separato da una virgola) e cambia i dati.
//
// lat e lng = coordinate. Come trovarle: su Google Maps fai clic destro
// sul punto -> clicca sui numeri in alto per copiarli.
// Il primo numero è lat, il secondo è lng.
//
// ATTENZIONE: i testi vanno tra virgolette "..." e ogni riga finisce con la virgola.

const LUOGHI = [
  {
    categoria: "psicologia",
    nome: "ESEMPIO - Centro di prova (da cancellare)",
    offerta: "Prima seduta gratuita, poi prezzo in base all'ISEE",
    indirizzo: "Piazza del Colosseo, Roma",
    sito: "https://www.esempio.it",
    lat: 41.8902,
    lng: 12.4922,
  },

];
