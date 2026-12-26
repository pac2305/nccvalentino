# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Utenti prioritari:** turisti e gruppi diretti o in partenza da località sciistiche e aeroporti (in particolare Sestriere, Torino Caselle, Milano Malpensa) che necessitano di un trasferimento affidabile, spazioso per bagagli voluminosi e prenotabile senza attese.
- **Utenti secondari (presenti nel servizio):** aziende per trasferte di dipendenti/dirigenti, privati locali di Valsusa e Val Sangone, anziani che necessitano di accompagnamento per visite mediche ed eventi/cerimonie.

## Product Purpose

Consentire a privati, turisti e aziende di verificare rapidamente la disponibilità e i mezzi di **NCC Valentino** e prenotare o richiedere un preventivo diretto 24/24h tramite chiamata, WhatsApp o e-mail.

Il successo si misura in richieste dirette qualificate (telefono `349 946 6093`, WhatsApp, e-mail `nccvalentino@gmail.com`) con dettagli di rotta, data, orario e numero passeggeri già chiari.

## Positioning

Contatto diretto con **Giovanni Valentino**, disponibilità 24/24h, tariffa e percorso concordati prima della partenza e flessibilità su tratte locali, nazionali e internazionali — senza intermediazione di call center o piattaforme terze.

## Operating Context

- Sito statico monopagina (`index.html`, `styles.css`, `script.js`), fruito soprattutto da mobile durante l'organizzazione di un viaggio, un arrivo in aeroporto o un'esigenza urgente di spostamento.
- Il modulo di "Richiesta rapida" non invia dati a un server: compone il messaggio e apre direttamente WhatsApp (`wa.me/393499466093`) o il client e-mail (`mailto:nccvalentino@gmail.com`).
- Presenza locale su Google Maps e Facebook.

## Capabilities and Constraints

- **Servizi confermati:** trasferimenti aeroportuali, servizi aziendali, assistenza anziani per visite mediche, trasporti su misura (eventi, cerimonie, rientri notturni, lunghe percorrenze).
- **Flotta confermata:** van 8 posti (Hyundai Staria) per gruppi, famiglie e bagagli; autovettura 4 posti per corse individuali e business.
- **Aree coperte:** Valsusa (Val di Susa), Val Sangone, Provincia di Torino, tutto il territorio nazionale e trasferimenti internazionali.
- **Vincoli tecnici e funzionali:** sito statico senza backend; nessun sistema di prenotazione automatica o pagamento online.
- **Punti da verificare / non ancora decisi:**
  - Il punteggio recensioni (`5,0 · 7 recensioni`) e il link di ricerca Google Maps su Sestriere presenti in `index.html` sono provvisori e vanno verificati con il profilo Google Business effettivo.
  - Gestione di eventuali lingue aggiuntive per turisti stranieri (attualmente solo italiano).
  - Pubblicazione di tariffe indicative vs. preventivo esclusivo su richiesta.

## Brand Commitments

- **Nome:** NCC Valentino (alternativo: Taxi - NccValentino), di Giovanni Valentino.
- **Recapiti ufficiali:**
  - Telefono principale (24/24h): `349 946 6093` (`+393499466093`)
  - Telefono secondario: `347 123 6687` (`+393471236687`)
  - E-mail: `nccvalentino@gmail.com`
  - WhatsApp: `https://wa.me/393499466093`
  - Facebook: `https://www.facebook.com/profile.php?id=100010282757807`
- **Asset di brand:** `assets/logo-ncc-valentino.png`, `favicon.svg`.

## Evidence on Hand

- **Asset fotografici e media:**
  - `assets/hero-fog.jpg` (hero attuale)
  - `assets/hero-ncc-valentino.jpg`
  - `assets/gallery-01.jpg` .. `assets/gallery-04.jpg` (presenti in `assets/`, `gallery-02.jpg` usata come `og:image`, le altre non ancora esposte in pagina)
  - `assets/turntable/frame-001.webp` .. `frame-071.webp` (sequenza 360° del van Hyundai Staria usata nel canvas `#turntableCanvas`)
- **Dati strutturati e SEO:** JSON-LD `TaxiService` in `index.html`, `llms.txt`, `robots.txt`.
- **Assenze da non inventare:** nessuna testimonianza testuale nominata, nessuna tariffa pubblica certificata, nessun indirizzo fisico completo confermato (oltre l'area servita e il query link provvisorio su Sestriere).

## Product Principles

1. **Priorità al contatto immediato:** numero di telefono, WhatsApp e richiesta rapida devono restare accessibili senza attrito, soprattutto da smartphone.
2. **Chiarezza operativa prima del viaggio:** capienza dei mezzi, copertura geografica e modalità di accordo preventivo su percorso e tariffa devono risultare evidenti a colpo d'occhio.
3. **Orientamento ai casi d'uso reali di valle e aeroporto:** evidenziare prima i trasferimenti per sciatori, gruppi e aeroporti (Sestriere, Caselle, Malpensa), mantenendo visibili i servizi aziendali e di assistenza locale.
4. **Veridicità dei dati:** non inventare tariffe, recensioni, indirizzi o credenziali non confermate.
