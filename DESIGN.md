---
name: NCC Valentino
description: Sistema visivo ad alto contrasto per servizio taxi e noleggio con conducente in Valsusa, Torino e aeroporti.
colors:
  taxi-signal: "#e8b828"
  taxi-signal-hover: "#f2c742"
  stone-paper: "#f6f5f0"
  stone-paper-alt: "#eceae2"
  pure-surface: "#ffffff"
  stone-line: "#d6d3c8"
  stone-line-hover: "#a9a497"
  ink-charcoal: "#11161c"
  ink-muted: "#47505a"
  night-asphalt: "#0e1216"
  night-surface: "#151b22"
  night-line: "#28313b"
  night-muted: "#b7c0c9"
  turntable-well: "#171a1f"
typography:
  display-hero:
    fontFamily: "Space Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.35rem, 4.8vw, 4.1rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Space Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.85rem, 3.2vw, 2.65rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Space Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title-form:
    fontFamily: "Space Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-lead:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1rem, 1.35vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  sm: "6px"
  md: "8px"
  full: "999px"
spacing:
  section-y: "clamp(4rem, 7vw, 6.25rem)"
  container-gutter: "2.5rem"
  card-pad: "clamp(1.5rem, 3vw, 2.25rem)"
  control-x: "1.35rem"
  control-y: "0.7rem"
  input-x: "0.85rem"
  input-y: "0.7rem"
components:
  button-primary:
    backgroundColor: "{colors.taxi-signal}"
    textColor: "{colors.ink-charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.taxi-signal-hover}"
  button-primary-sm:
    backgroundColor: "{colors.taxi-signal}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.md}"
    padding: "0.45rem 1rem"
    height: "40px"
  button-outline-light:
    backgroundColor: "rgba(14, 18, 22, 0.4)"
    textColor: "{colors.stone-paper}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-outline-dark-hover:
    backgroundColor: "{colors.ink-charcoal}"
    textColor: "{colors.stone-paper}"
  input-field:
    backgroundColor: "{colors.stone-paper}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 0.85rem"
  input-field-focus:
    backgroundColor: "{colors.pure-surface}"
  booking-card:
    backgroundColor: "{colors.pure-surface}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.md}"
    padding: "clamp(1.5rem, 3vw, 2.25rem)"
  header-bar:
    backgroundColor: "rgba(14, 18, 22, 0.94)"
    textColor: "{colors.stone-paper}"
    height: "72px"
---

# Design System: NCC Valentino

## Overview
**Creative North Star: "The Night Transfer Board"**

Un tabellone di partenza alpino ad alto contrasto: fondo asfalto notturno per orientamento immediato, ampie bande in carta pietra per lettura rilassata e un unico accento ambra/giallo taxi riservato alle azioni e ai segnali di stato. L'interfaccia si ispira alla segnaletica stradale di montagna e ai tabelloni aeroportuali: nessun ornamento superfluo, numeri tabellari dove conta la precisione (orari, telefono, gradi del turntable) e gerarchia tipografica netta.

Le superfici lavorano per alternanza cromatica netta tra bande scure e chiare, riducendo l'uso di cornici e ombre al minimo indispensabile. L'unica densità elevata è riservata al modulo di richiesta rapida e alla vista a 360° del van Hyundai Staria; tutto il resto respira con ampio spazio negativo e righe divisorie da 1px. Sono esclusi gradienti decorativi, card affollate e micro-badge ridondanti.

**Key Characteristics:**
- Alternanza ritmica tra Asfalto notturno (`#0e1216`) e Carta pietra (`#f6f5f0` / `#eceae2`).
- Un solo accento segnaletico ad alta visibilità (`#e8b828`), usato con parsimonia su CTA primarie, focus ring, indicatori di stato e titoli su fondo scuro.
- Coppia tipografica geometrica/umanista: `Space Grotesk` per titoli e dati chiave, `Plus Jakarta Sans` per testi, form e controlli.
- Numeri tabellari (`tabular-nums`) su pulsanti telefonici, fatti hero, dettagli contatto e HUD del turntable 360°.
- Superfici piatte con ombre riservate solo agli elementi operativi focali (form di prenotazione, stage 360° e targa logo).

## Colors
La palette è bipolare (scuro notturno vs. carta pietra calda) con un unico accento giallo segnaletico ad alto contrasto che guida lo sguardo verso azione e copertura.

### Primary
- **Segnale taxi / Ambra alpina** (`#e8b828`, `--accent`): CTA primarie, marchio `brand-mark`, sottolineature dei link testuali, progress bar del turntable, pallini della copertura operativa, stelle recensioni, titoli delle colonne vantaggi su fondo scuro e focus ring (`outline: 2px`).
- **Segnale taxi hover** (`#f2c742`, `--accent-hover`): stato hover delle CTA primarie per feedback luminoso immediato.
- **Inchiostro su ambra** (`#11161c`, `--accent-ink`): testo e icone sopra superfici gialle per garantire contrasto pieno.

### Neutral
- **Carta pietra** (`#f6f5f0`, `--bg` / `--dark-ink`): sfondo principale delle sezioni chiare (`Servizi`, `Contatti`) e colore testo principale sulle sezioni scure (`Header`, `Hero`, `Vantaggi`, `Footer`).
- **Carta pietra seconda** (`#eceae2`, `--bg-alt`): banda di stacco per la sezione `Flotta` e sfondo dei contenitori icona nei servizi.
- **Superficie bianca** (`#ffffff`, `--surface`): fondo del modulo `Richiesta rapida`, del riquadro `fleet-summary`, del `logo-plate` e stato focus dei campi input.
- **Linea pietra** (`#d6d3c8`, `--line`): divisori orizzontali delle liste servizi, bordi della banda flotta, contorni di form e campi.
- **Linea pietra hover** (`#a9a497`): intensificazione del bordo input/select/textarea al passaggio del cursore.
- **Inchiostro carbone** (`#11161c`, `--ink`): testo primario e bordi dei pulsanti secondari su fondo chiaro.
- **Inchiostro secondario** (`#47505a`, `--ink-muted`): testi descrittivi, didascalie, note del modulo e HUD del turntable su fondo chiaro.
- **Asfalto notturno** (`#0e1216`, `--dark-bg`): fondo di `Hero`, `Vantaggi`, `Footer` e menu mobile. Header usa la versione traslucida `rgba(14, 18, 22, 0.94)` con `backdrop-filter: blur(10px)`.
- **Superficie notturna** (`#151b22`, `--dark-surface`): tono intermedio riservato a eventuali pannelli scuri.
- **Linea notturna** (`#28313b`, `--dark-line`): bordi sottili da 1px di header, footer, griglia vantaggi e stage del turntable.
- **Testo notturno attenuato** (`#b7c0c9`, `--dark-muted`): navigazione header, lead hero, testi colonne vantaggi e link footer su fondo scuro.
- **Vasca turntable** (`#171a1f`): fondo neutro scuro dello stage 16:9 dietro i frame WebP del van.

### Named Rules
**The One Signal Rule.** Il giallo `#e8b828` non si usa mai come sfondo di intere sezioni né come testo corrente su carta chiara: compare solo su CTA primarie, indicatori puntiformi, focus ring, progress bar, underline spesse (`2px`) e titoli `h3` su asfalto notturno.
**The High-Contrast Band Rule.** Ogni sezione adiacente alterna polarità o tono (`Hero` scuro -> `Servizi` carta pietra -> `Flotta` carta pietra seconda -> `Vantaggi` asfalto notturno -> `Contatti` carta pietra -> `Footer` asfalto notturno) senza bisogno di separatori decorativi.

## Typography
**Display Font:** `Space Grotesk, system-ui, -apple-system, sans-serif` — geometrica e compatta, con tracking negativo (`-0.025em`) e `text-wrap: balance`, usata per `h1`, `h2`, `h3`, nome brand, angolo del turntable e valori chiave in `hero-facts`.
**Body / Label Font:** `Plus Jakarta Sans, system-ui, -apple-system, sans-serif` — leggibile e pulita su schermi piccoli, usata per paragrafi, navigazione, pulsanti, etichette e campi input.

### Hierarchy
- **Display Hero** (`700`, `clamp(2.35rem, 4.8vw, 4.1rem)`, `1.12`, `-0.025em`, `max-width: 15ch`): titolo principale `<h1>` dell'hero.
- **Headline** (`700`, `clamp(1.85rem, 3.2vw, 2.65rem)`, `1.12`, `-0.025em`, `max-width: 20ch`): titoli `<h2>` di ogni sezione.
- **Title Form** (`700`, `1.45rem`, `1.12`, `-0.025em`): intestazione del modulo `Richiesta rapida`.
- **Title** (`600`, `1.25rem` nei servizi / `1.3rem` nei vantaggi, `1.12`, `-0.025em`): sottotitoli `<h3>` di servizio e colonna vantaggio.
- **Body Lead** (`400`, `clamp(1rem, 1.35vw, 1.125rem)`, `1.6`, `max-width: 56ch`): sottotitolo dell'hero e introduzioni di sezione (`1.02rem`, `max-width: 52ch`).
- **Body** (`400`, `1rem`, `1.6`, `max-width: 58ch` servizi / `38ch` vantaggi): testo corrente e descrizioni.
- **Label / Control** (`500` nav `0.9375rem`, `600` pulsanti `0.95rem` / `0.875rem` small e label form, `700` etichetta copertura): etichette, voci menu e azioni.
- **Caption / Meta** (`400`, `0.8125rem`–`0.875rem`): `dt` dei fatti hero e contatti, note feedback e footer.

### Named Rules
**The Tabular Precision Rule.** Applicare sempre `font-variant-numeric: tabular-nums` a pulsanti contenenti numeri di telefono, `hero-facts`, `contact-details` e `turntable-hud` per evitare salti orizzontali.

## Layout
- **Contenitore:** `.container` centrato con `width: min(1160px, 100% - 2.5rem)`.
- **Ritmo verticale sezioni:** `padding-block: clamp(4rem, 7vw, 6.25rem)`.
- **Header sticky:** altezza minima `72px`, con `scroll-padding-top: 84px` sull'elemento `html` per non coprire gli anchor link.
- **Griglie desktop:**
  - `Servizi` (`.split-layout`): due colonne asimmetriche `0.85fr / 1.15fr`, gap `3rem 4.5rem`, con colonna sinistra `sticky` (`top: 104px`).
  - `Flotta` (`.turntable-scroll`): contenitore scroll-driven alto `260vh` (`220vh` <= 920px, `200vh` <= 720px) con stage `sticky` a `top: 88px` (`84px` mobile), aspetto `16 / 9`, `max-height: calc(100svh - 170px)`.
  - `Vantaggi` (`.advantages-grid`): tre colonne uguali `repeat(3, minmax(0, 1fr))`, gap `2.5rem`, linea superiore da `1px`.
  - `Contatti` (`.contact-layout`): due colonne `0.95fr / 1.05fr`, gap `3rem 4rem`.
  - Campi affiancati form (`.field-row`): due colonne uguali `repeat(2, minmax(0, 1fr))`, gap `1rem`.
- **Breakpoint:**
  - `920px`: `.split-layout`, `.contact-layout` e `.advantages-grid` passano a colonna singola; `.split-lead` perde lo sticky.
  - `720px`: appare `.nav-toggle`, il menu `.site-nav` diventa drawer verticale sotto l'header (`top: 72px`), il numero nel pulsante header si nasconde lasciando l'icona, `.field-row` diventa colonna singola, lo scrim hero diventa verticale, `.turntable-hint` sparisce.
- **Accessibilità movimento:** con `prefers-reduced-motion: reduce`, `scroll-behavior: auto`, lo stage turntable torna statico (`height: auto`, `position: static`) e le transizioni sono ridotte a `0.01ms`.

## Elevation & Depth
Approccio prevalentemente piatto basato su contrasto cromatico tra bande e bordi sottili da `1px`. Le ombre compaiono solo su tre elementi che si staccano intenzionalmente dal piano: il modulo `Richiesta rapida`, lo stage del turntable 360° e la targa del logo.

**Shadow Vocabulary:**
- **Ombra leggera** (`--shadow-sm: 0 2px 10px rgba(14, 18, 22, 0.06)`): applicata a `.logo-plate`.
- **Ombra media** (`--shadow-md: 0 12px 32px rgba(14, 18, 22, 0.12)`): applicata a `.turntable-stage` e `.booking-form`.

### Named Rules
**The Earned Shadow Rule.** Liste servizi, colonne vantaggi, riepilogo flotta e barra copertura restano piatti con soli bordi `1px` o sfondi tonali; l'ombra media è riservata al modulo operativo di contatto e allo stage interattivo 360°.

## Shapes
Geometria pulita, moderatamente arrotondata e coerente:
- **Raggio medio** (`8px`, `--radius`): pulsanti, contenitore riepilogo flotta, stage del turntable, targa logo e modulo `Richiesta rapida`.
- **Raggio piccolo** (`6px`): marchio `brand-mark`, bottone menu mobile `.nav-toggle`, icone servizi `.service-icon` e campi input/select/textarea.
- **Pillola / Cerchio** (`999px` / `50%`): traccia di progresso `.turntable-track` e pallini indicatori di `.coverage-list`.
- **Bordi:** sempre `1px solid` (`--line` su chiaro, `--dark-line` su scuro). Nessun bordo spesso decorativo tranne `outline: 2px solid #e8b828` con `outline-offset: 3px` per `:focus-visible`.

## Components
### Buttons
Controlli tattili ad altezza piena (`48px`, `40px` variante small) con transizione `0.2s cubic-bezier(0.16, 1, 0.3, 1)` e `translateY(1px)` su `:active`.
- **Primary (`.btn-primary`)**: sfondo Segnale taxi (`#e8b828`), testo Inchiostro carbone (`#11161c`), padding `0.7rem 1.35rem`, raggio `8px`. Hover: `#f2c742`. Focus: outline ambra `2px` con offset `3px`.
- **Primary Small (`.btn-primary.btn-sm`)**: altezza `40px`, padding `0.45rem 1rem`, testo `0.875rem`; usato nell'header. Sotto `720px` mostra solo l'icona con padding orizzontale `0.7rem`.
- **Outline Light (`.btn-outline-light`)**: usato su foto/scuro (`WhatsApp` in hero); sfondo `rgba(14, 18, 22, 0.4)`, bordo `rgba(246, 245, 240, 0.34)`, testo Carta pietra (`#f6f5f0`). Hover: bordo pieno `#f6f5f0`, sfondo `rgba(246, 245, 240, 0.1)`.
- **Outline Dark (`.btn-outline-dark`)**: usato su chiaro (`Invia via e-mail`); bordo e testo `#11161c`, sfondo trasparente. Hover: inversione piena con sfondo `#11161c` e testo `#f6f5f0`.

### Header & Navigation
Barra fissa superiore (`72px`) in Asfalto notturno traslucido (`rgba(14, 18, 22, 0.94)`) con blur `10px` e bordo inferiore `--dark-line`.
- **Brand**: quadrato `34×34px` ambra con icona volante SVG e nome `NCC Valentino` in `Space Grotesk` (`1.1rem`).
- **Link nav**: testo `--dark-muted`, hover `--dark-ink`. Su mobile (`<= 720px`) si apre come pannello verticale tramite `.nav-toggle` (`40×40px`, bordo `--dark-line`, raggio `6px`).

### Hero Scrim & Facts Bar
Sezione a piena larghezza (`min-height: clamp(560px, 78vh, 720px)`) con immagine fotografica `object-fit: cover` (`object-position: 62% 50%`, `68% 50%` su mobile) protetta da doppio gradiente scuro su desktop e gradiente verticale su mobile. In basso, `.hero-facts` separa i tre dati sintetici con `border-top: 1px solid rgba(246, 245, 240, 0.16)`.

### Service List Row
Riga editoriale piatta con griglia `44px / 1fr` tra divisori orizzontali `1px solid #d6d3c8`. L'icona siede in un quadrato `44×44px` (`6px` radius, sfondo `#eceae2`) senza bordi o ombre.

### 360° Vehicle Turntable (Signature Component)
Visualizzatore scroll-driven (`#turntableCanvas`) in cornice `16:9` con bordo `--dark-line`, raggio `8px` e ombra `--shadow-md`. Sotto lo stage, `.turntable-hud` allinea angolo in gradi (`Space Grotesk`, `min-width: 13.5ch`), barra di progresso sottile `3px` (`#d6d3c8` con riempimento `#e8b828` scalato via `transform: scaleX(...)`) e suggerimento testuale nascosto su mobile.

### Booking Form & Inputs
Scheda bianca con bordo `1px solid #d6d3c8`, raggio `8px`, padding `clamp(1.5rem, 3vw, 2.25rem)` e ombra `--shadow-md`.
- **Campi (`.field input`, `select`, `textarea`)**: sfondo Carta pietra (`#f6f5f0`), bordo `1px solid #d6d3c8`, raggio `6px`, padding `0.7rem 0.85rem`. Hover: bordo `#a9a497`. Focus: sfondo bianco `#ffffff`, bordo `#11161c` e `:focus-visible` con `outline: 2px solid #e8b828` (`outline-offset: 2px`).
- **Feedback (`.form-feedback`)**: area `aria-live="polite"` con `min-height: 1.3em` per evitare layout shift durante la validazione o apertura link.

### Coverage Bar & Fleet Summary
- **Fleet Summary**: box bianco piatto (`border: 1px solid #d6d3c8`, `radius: 8px`, `padding: 1rem 1.25rem`) con riepilogo capacitivo 2 righe.
- **Coverage Bar**: fascia inferiore separata da `border-top: 1px solid #d6d3c8`, voci inline precedute da pallino `6×6px` in `#e8b828`.

## Do's and Don'ts
### Do:
- **Do** mantenere l'alternanza cromatica tra `#0e1216` (Asfalto notturno) e `#f6f5f0` / `#eceae2` (Carta pietra) per scandire le sezioni.
- **Do** riservare `#e8b828` esclusivamente a CTA primarie, indicatori, underline `2px`, focus ring e titoli su fondo scuro.
- **Do** usare `Space Grotesk` per tutti i titoli (`h1`–`h3`), valori chiave e gradi del turntable, e `Plus Jakarta Sans` per testi e form.
- **Do** applicare `font-variant-numeric: tabular-nums` a telefoni, orari, gradi e dati numerici affiancati.
- **Do** rispettare `prefers-reduced-motion: reduce` disattivando lo scroll-lock del turntable e azzerando la durata delle transizioni.

### Don't:
- **Don't** applicare ombre a righe servizi, colonne vantaggi o card secondarie; l'elevazione resta riservata a `.booking-form`, `.turntable-stage` e `.logo-plate`.
- **Don't** introdurre un secondo colore d'accento accanto a `#e8b828`.
- **Don't** usare `#e8b828` come colore di testo corrente su sfondi chiari (`#f6f5f0`, `#eceae2`, `#ffffff`) per insufficiente contrasto.
- **Don't** aggiungere gradienti decorativi, card ridondanti o angoli arrotondati superiori a `8px` sui contenitori (i soli elementi `999px`/`50%` sono la barra di progresso e i pallini di copertura).
