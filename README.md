# Copilot Prompt-bibliotek

Et enkelt, statisk web-basert prompt-bibliotek for Microsoft 365 Copilot.

## 📋 Innhold

Dette biblioteket inneholder ferdige, gjenbrukbare prompter organisert i følgende kategorier:

- **Outlook – E-post**: Skrive, svare, oppsummere og følge opp e-post
- **Teams – Møter**: Møtereferat, oppgaver og samarbeid
- **Word – Dokumenter**: Struktur, kvalitet og tydelig språk
- **Excel – Analyse**: Tall, innsikt og beslutningsgrunnlag
- **PowerPoint – Presentasjoner**: Slides, struktur og ledersammendrag
- **Generelle prompter**: Kan brukes i alle Copilot-flater

## 🗂️ Mappestruktur

```
/
├── index.html                # Hovedside med kategorivelger
├── prompts.html              # Viser prompter for valgt kategori
├── README.md                 # Denne filen
└── assets/
    ├── data/
    │   ├── categories.json   # Oversikt over kategorier
    │   ├── outlook.json      # Outlook-prompter
    │   ├── teams.json        # Teams-prompter
    │   ├── word.json         # Word-prompter
    │   ├── excel.json        # Excel-prompter
    │   ├── powerpoint.json   # PowerPoint-prompter
    │   └── general.json      # Generelle prompter
    ├── js/
    │   └── prompts.js        # Hovedlogikk
    └── css/
        └── style.css         # Design og layout
```

## 🚀 Komme i gang

### Lokal testing

1. Åpne `index.html` i nettleseren
2. Velg en kategori
3. Kopier ønskede prompter

### Hosting på SharePoint

1. Last opp alle filer til et SharePoint-dokumentbibliotek
2. Del lenken til `index.html`
3. Ansatte kan nå åpne siden direkte fra SharePoint

### Hosting på Netlify/GitHub Pages

1. Last opp prosjektmappen til GitHub
2. Koble til Netlify eller aktiver GitHub Pages
3. Del URL-en med teamet

## ➕ Legge til nye prompter

### Legge til en prompt i eksisterende kategori

1. Åpne relevant JSON-fil i `assets/data/`
2. Legg til nytt objekt i `prompts`-arrayet:

```json
{
  "title": "Din tittel",
  "prompt": "Din prompt-tekst"
}
```

3. Lagre filen – ingen endringer i JavaScript nødvendig!

### Legge til en ny kategori

1. Opprett ny JSON-fil i `assets/data/`, f.eks. `onenote.json`:

```json
{
  "category": "OneNote – Notater",
  "prompts": [
    {
      "title": "Din tittel",
      "prompt": "Din prompt-tekst"
    }
  ]
}
```

2. Legg til kategorien i `categories.json`:

```json
{
  "id": "onenote",
  "title": "OneNote – Notater",
  "description": "Strukturere og søke i notater"
}
```

3. Ferdig! Kategorien vises automatisk på forsiden.

## 🎨 Tilpasning

### Endre farger

Rediger CSS-variablene i `assets/css/style.css`:

```css
/* Hovedfarge (blå) */
#0078d4 → din farge

/* Gradient */
linear-gradient(135deg, #0078d4 0%, #106ebe 100%)
```

### Endre layout

- Grid-kolonner: `.categories-grid` og `#prompt-container`
- Spacing: `.container` padding og margins
- Responsive breakpoints: `@media` queries

## 🔒 Sikkerhet og personvern

- Ingen data sendes til eksterne servere
- Alt kjører lokalt i nettleseren
- Ingen tracking eller analyse
- Kan kjøres helt offline

## 🛠️ Teknisk

- **HTML5** for struktur
- **Vanilla JavaScript** (ingen avhengigheter)
- **CSS3** med flexbox og grid
- **JSON** for datalagring
- Fungerer i alle moderne nettlesere

## 📝 Vedlikehold

Dette biblioteket er designet for enkel vedlikehold:

- ✅ Ingen hardkoding i JavaScript
- ✅ Alle prompter i JSON-filer
- ✅ Lett å utvide med nye kategorier
- ✅ Ingen byggeprosess nødvendig

## 🔮 Fremtidige utvidelser

Mulige forbedringer:

- Søkefunksjon på tvers av kategorier
- Favorittmarkering
- Rollespesifikke prompter
- Eksport til PDF
- Delefunksjon (epost/Teams)
- Historikk over kopierte prompter

## 📞 Support

Ved spørsmål eller problemer:

1. Sjekk at alle filer er lastet opp korrekt
2. Kontroller at JSON-filene har riktig syntaks
3. Åpne nettleserens utviklerkonsoll (F12) for feilmeldinger

## 📄 Lisens

Internt bruk i organisasjonen.

---

**Versjon**: 1.0  
**Sist oppdatert**: Januar 2026
