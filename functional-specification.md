# Funkční specifikace: Aplikace pro osobní produktivitu

## 1. Přehled projektu

### 1.1 Název projektu
**ProductiviMe** (pracovní název)

### 1.2 Účel aplikace
Webová aplikace pro komplexní řízení osobní produktivity, kombinující denní plánování s dlouhodobým strategickým rozvojem a sledováním návyků.

### 1.3 Cílový uživatel
- Primárně single-user (osobní použití)
- Uživatelé zaměření na osobní rozvoj a produktivitu
- Lidé bojující s prokrastinací

### 1.4 Typ aplikace
- **Platforma**: Webová aplikace (Multi-page)
- **Data**: Non-database storage (JSON/YAML soubory)
- **Sync**: Možnost sdílení souborů mezi zařízeními (Dropbox, Google Drive, OneDrive)
- **Design**: Minimalistický, světlé barvy

---

## 2. Funkční požadavky

### 2.1 To-Do Today (Denní úkoly)

**Popis**: Modul pro správu denních úkolů s fokusem na aktuální den.

**Hlavní funkce**:
- Vytvoření nového úkolu pro dnešní den
- Označení úkolu jako splněný/nesplněný
- Prioritizace úkolů (High/Medium/Low)
- Nastavení časového odhadu (kolik minut/hodin zabere)
- Kategorizace úkolů (práce, osobní, zdraví, atd.)
- Přesunutí nesplněného úkolu na další den
- Historie denních úkolů (archiv)

**User Stories**:
- Jako uživatel chci vidět seznam úkolů na dnes, abych věděl, co mám udělat
- Jako uživatel chci rychle přidat nový úkol, abych neztratil momentum
- Jako uživatel chci vidět, kolik času mi dnes zbývá na úkoly
- Jako uživatel chci vidět historii mých denních úkolů za poslední týden/měsíc

**UI Prvky**:
- Seznam úkolů s checkboxy
- Tlačítko "Přidat úkol"
- Filtry (všechny/aktivní/dokončené)
- Časová osa dne (vizualizace volného času)
- Progress bar (% dokončených úkolů dnes)

---

### 2.2 Dlouhodobé cíle

**Popis**: Správa a sledování dlouhodobých cílů (3 měsíce - 5 let).

**Hlavní funkce**:
- Vytvoření dlouhodobého cíle s popisem
- Definice časového horizontu (3 měsíce, 6 měsíců, 1 rok, 3 roky, 5 let)
- Rozdělení cíle na menší milníky
- Sledování pokroku (% completion)
- Propojení s denními úkoly (úkol může být krokem k cíli)
- Status cíle (Aktivní/Pozastaveno/Dokončeno/Zrušeno)
- Kategorie cílů (kariéra, zdraví, vztahy, finance, osobní rozvoj)

**User Stories**:
- Jako uživatel chci vidět všechny své dlouhodobé cíle na jednom místě
- Jako uživatel chci sledovat pokrok u každého cíle
- Jako uživatel chci rozdělit velký cíl na menší kroky
- Jako uživatel chci vidět, které denní úkoly přispívají k mým cílům

**UI Prvky**:
- Karta pro každý cíl s progress barem
- Timeline view (zobrazení cílů na časové ose)
- Detail cíle s milníky
- Dashboard s přehledem všech aktivních cílů

---

### 2.3 Rozvojové plány

**Popis**: Strukturované plány pro osobní a profesní rozvoj.

**Hlavní funkce**:
- Vytvoření rozvojového plánu (např. "Naučit se Python", "Zlepšit prezentační dovednosti")
- Definice kroků v plánu
- Zdroje a materiály (odkazy, knihy, kurzy)
- Sledování času stráveného na plánu
- Reflexe a poznámky k pokroku
- Deadline pro dokončení

**User Stories**:
- Jako uživatel chci vytvořit strukturovaný plán pro naučení nové dovednosti
- Jako uživatel chci sledovat, kolik času jsem věnoval svému rozvoji
- Jako uživatel chci zaznamenat užitečné zdroje pro své učení
- Jako uživatel chci reflektovat svůj pokrok

**UI Prvky**:
- Seznam rozvojových plánů
- Detail plánu s kroky a zdroji
- Time tracker
- Poznámkový blok pro reflexi

---

### 2.4 Vize a motto

**Popis**: Definice osobní vize a životního motta.

**Hlavní funkce**:
- Textové pole pro dlouhodobou vizi (5-10 let)
- Textové pole pro životní motto/hodnoty
- Vizualizace vize (možnost přidat obrázek/citát)
- Připomenutí vize (zobrazení na dashboardu)
- Historie verzí vize (jak se mění v čase)

**User Stories**:
- Jako uživatel chci mít svou vizi vždy viditelnou, abych se na ni zaměřoval
- Jako uživatel chci formulovat své hodnoty a motto
- Jako uživatel chci vidět, jak se má vize vyvíjela v čase

**UI Prvky**:
- Editor pro vizi a motto
- Widget na dashboardu s aktuální vizí
- Galerie verzí vize

---

### 2.5 Silné stránky

**Popis**: Katalog osobních silných stránek a kompetencí.

**Hlavní funkce**:
- Seznam silných stránek (soft/hard skills)
- Hodnocení úrovně (1-5 hvězdiček)
- Důkazy/příklady použití silné stránky
- Kategorizace (technické, interpersonální, kreativní, atd.)
- Možnost přidat, jak a kdy silnou stránku využít

**User Stories**:
- Jako uživatel chci mít přehled svých silných stránek
- Jako uživatel chci sledovat, jak se moje kompetence zlepšují
- Jako uživatel chci mít příklady, kdy jsem silnou stránku využil

**UI Prvky**:
- Grid/seznam silných stránek
- Rating system (hvězdičky)
- Detail stránky s příklady
- Vizualizace kompetencí (radar chart)

---

### 2.6 CV a úspěchy

**Popis**: Evidece profesních úspěchů a aktualizace CV.

**Hlavní funkce**:
- Timeline úspěchů (chronologický seznam)
- Kategorie úspěchů (profesní, osobní, akademické)
- Popis úspěchu + datum
- Export do CV formátu
- Tagy a klíčová slova
- Možnost přiložit dokumenty/certifikáty (odkazy)

**User Stories**:
- Jako uživatel chci zaznamenávat své úspěchy průběžně
- Jako uživatel chci mít přehled o své kariérní cestě
- Jako uživatel chci snadno aktualizovat své CV
- Jako uživatel chci vidět svůj pokrok za posledních X let

**UI Prvky**:
- Timeline view úspěchů
- Formulář pro přidání úspěchu
- Filtrování podle kategorie/roku
- Export tlačítko

---

### 2.7 Strategické aktivity

**Popis**: Pravidelné aktivity důležité pro dlouhodobý úspěch (Eisenhower matice - důležité, ale ne nutně naléhavé).

**Hlavní funkce**:
- Definice strategických aktivit (např. "Networking", "Čtení knih", "Cvičení")
- Nastavení doporučené frekvence (denně/týdně/měsíčně)
- Sledování, kdy byla aktivita naposledy provedena
- Upozornění, pokud aktivita nebyla provedena dlouho
- Statistiky (kolikrát za měsíc, trend)

**User Stories**:
- Jako uživatel chci definovat aktivity, které jsou pro mě strategicky důležité
- Jako uživatel chci být upozorněn, když aktivitu zanedbávám
- Jako uživatel chci vidět, zda se věnuji důležitým aktivitám pravidelně

**UI Prvky**:
- Seznam strategických aktivit
- Indikátor "poslední provedení"
- Tlačítko "Provedeno dnes"
- Dashboard widget s varováním

---

### 2.8 Bucket List

**Popis**: Seznam věcí, které chce uživatel zažít/dokončit během života nebo roku.

**Hlavní funkce**:
- Dvě kategorie: Životní bucket list / Roční bucket list
- Přidání položky s popisem
- Označení jako splněné (s datem)
- Možnost přidat fotku/poznámku k splněné položce
- Archiv splněných položek
- Transfer mezi životní a roční (např. z velkého cíle udělat roční úkol)

**User Stories**:
- Jako uživatel chci mít seznam věcí, které chci zažít v životě
- Jako uživatel chci si dát roční cíle na bucket list
- Jako uživatel chci oslavit splnění položky na bucket listu
- Jako uživatel chci vidět, co jsem už dokázal

**UI Prvky**:
- Dvě záložky: Životní / Roční
- Seznam položek
- Modal pro detail položky
- Galerie splněných položek

---

### 2.9 Hlídání termínů

**Popis**: Kalendář důležitých termínů a upomínek (lékař, doklady, atd.).

**Hlavní funkce**:
- Přidání termínu s datem a časem
- Kategorie (zdraví, dokumenty, finance, auto, atd.)
- Notifikace X dní předem
- Opakující se termíny (např. každý rok obnovit OP)
- Status (čeká/hotovo)
- Možnost přidat poznámku
- Kalendářní view a list view

**User Stories**:
- Jako uživatel chci být upozorněn na důležité termíny s předstihem
- Jako uživatel chci mít přehled o všech nadcházejících termínech
- Jako uživatel chci nastavit opakující se události (roční)
- Jako uživatel chci označit termín jako vyřízený

**UI Prvky**:
- Kalendář (měsíční view)
- Seznam nadcházejících termínů (seřazený podle data)
- Formulář pro přidání termínu
- Notifikační systém (banner/alert)
- Filtr podle kategorie

---

### 2.10 Buzerlístek

**Popis**: Tabulka pro sledování denních návyků a aktivit inspirovaná metodou z knihy "Konec prokrastinace" od Petra Ludwiga.

**Hlavní funkce**:
- Definice sledovaných aktivit (např. "Vstát v 7:30", "30 min cvičení", "Přečíst 20 stran")
- Denní tabulka s daty (sloupce) a aktivitami (řádky)
- Označení splněno (zelená) / nesplněno (červená)
- Zobrazení týdne/měsíce najednou
- Statistiky úspěšnosti (% za týden/měsíc)
- Možnost archivovat staré aktivity a vytvořit nové
- Export do vizualizace (heatmap)

**User Stories**:
- Jako uživatel chci sledovat svoje denní návyky v jednoduché tabulce
- Jako uživatel chci vidět vizuální feedback (zelená/červená)
- Jako uživatel chci vidět svůj pokrok v dodržování návyků
- Jako uživatel chci se postupně naučit dělat věci pravidelně

**UI Prvky**:
- Tabulka s datumy a aktivitami
- Klikací buňky (zelená/červená/prázdná)
- Statistický přehled (% úspěšnosti)
- Formulář pro správu aktivit
- Heatmap vizualizace

**Reference**: Koncept vychází z knihy [Konec prokrastinace](https://www.konec-prokrastinace.cz/kniha/) od Petra Ludwiga.

---

## 3. Technická architektura

### 3.1 Frontend

**Doporučená technologie**:
- **Framework**: React / Vue.js / Next.js
- **Routing**: React Router / Vue Router
- **State Management**: Context API / Pinia / Zustand
- **Styling**: TailwindCSS (pro minimalistický design)
- **Komponenty**: Headless UI / Radix UI
- **Barvy**: Světlá paleta (bílá, světle modrá, pastelové tóny)

**Struktura stránek** (Multi-page):
1. `/` - Dashboard (přehled všech modulů)
2. `/today` - To-Do Today
3. `/goals` - Dlouhodobé cíle
4. `/development` - Rozvojové plány
5. `/vision` - Vize a motto
6. `/strengths` - Silné stránky
7. `/achievements` - CV a úspěchy
8. `/strategic` - Strategické aktivity
9. `/bucketlist` - Bucket List
10. `/deadlines` - Hlídání termínů
11. `/buzzer` - Buzerlístek
12. `/settings` - Nastavení

### 3.2 Data Storage

**Formát**: JSON nebo YAML soubor

**Struktura souborů**:
```
/data
  ├── config.json          # Nastavení aplikace
  ├── todos.json           # Denní úkoly
  ├── goals.json           # Dlouhodobé cíle
  ├── development.json     # Rozvojové plány
  ├── vision.json          # Vize a motto
  ├── strengths.json       # Silné stránky
  ├── achievements.json    # CV a úspěchy
  ├── strategic.json       # Strategické aktivity
  ├── bucketlist.json      # Bucket list
  ├── deadlines.json       # Termíny
  └── buzzer.json          # Buzerlístek data
```

**Synchronizace**:
- Manuální export/import JSON souborů
- Možnost ukládat složku `/data` do cloud storage (Dropbox, Google Drive)
- Při změně dat automatické ukládání do lokálního souboru
- Možnost budoucího rozšíření o automatickou synchronizaci

### 3.3 Data Models

#### To-Do Today
```json
{
  "date": "2026-02-05",
  "tasks": [
    {
      "id": "uuid",
      "title": "Napsat report",
      "completed": false,
      "priority": "high",
      "estimatedTime": 60,
      "category": "work",
      "linkedGoalId": "goal-uuid",
      "createdAt": "2026-02-05T08:00:00Z"
    }
  ]
}
```

#### Dlouhodobé cíle
```json
{
  "goals": [
    {
      "id": "uuid",
      "title": "Naučit se Python",
      "description": "Stát se Python developerem",
      "horizon": "1-year",
      "category": "career",
      "status": "active",
      "progress": 45,
      "milestones": [
        {
          "id": "uuid",
          "title": "Dokončit kurz",
          "completed": true,
          "completedAt": "2026-01-15"
        }
      ],
      "createdAt": "2025-12-01",
      "targetDate": "2026-12-01"
    }
  ]
}
```

#### Buzerlístek
```json
{
  "activities": [
    {
      "id": "uuid",
      "name": "Vstát v 7:30",
      "active": true,
      "createdAt": "2026-01-01"
    }
  ],
  "records": [
    {
      "date": "2026-02-05",
      "activityId": "uuid",
      "completed": true
    }
  ]
}
```

*(Podobné struktury pro ostatní moduly)*

---

## 4. UI/UX Design

### 4.1 Design Principy

- **Minimalismus**: Čisté rozhraní, maximum "white space"
- **Intuitivnost**: Snadné ovládání bez nutnosti školení
- **Rychlost**: Rychlé načítání, responsive design
- **Konzistence**: Jednotné UI prvky napříč aplikací
- **Vizuální feedback**: Jasné indikátory stavu, animace při akcích

### 4.2 Barevná paleta

**Primární barvy**:
- Pozadí: `#FFFFFF`, `#F8F9FA`
- Hlavní akce: `#4A90E2` (modrá)
- Úspěch: `#7ED321` (zelená)
- Varování: `#F5A623` (oranžová)
- Chyba: `#D0021B` (červená)
- Text: `#2C3E50` (tmavě šedá)
- Sekundární text: `#7F8C8D` (šedá)

**Akcentní barvy** (pastelové):
- `#E8F4FD` (světle modrá)
- `#FFF4E6` (světle oranžová)
- `#F0F9FF` (ledově modrá)

### 4.3 Typografie

- **Font**: Inter, Open Sans, nebo system font stack
- **Velikosti**:
  - H1: 32px
  - H2: 24px
  - H3: 20px
  - Body: 16px
  - Small: 14px

### 4.4 Komponenty

**Společné UI komponenty**:
- Navigace (sidebar nebo top navbar)
- Karty (pro zobrazení cílů, úkolů, atd.)
- Modaly (pro detail položek)
- Formuláře (konzistentní input fields)
- Tlačítka (primární, sekundární, ghost)
- Progress bars
- Checkboxy a radio buttons
- Date pickers
- Notifications/Toasts

### 4.5 Dashboard

**Hlavní stránka** (`/`) by měla zobrazovat:
- Vize/motto widget (nahoře)
- To-Do Today preview (top 5 úkolů)
- Nadcházející termíny (příštích 7 dní)
- Buzerlístek preview (poslední 3 dny)
- Progress dlouhodobých cílů (top 3)
- Strategické aktivity - upozornění
- Quick actions (tlačítka pro rychlý přístup)

---

## 5. Funkční flow

### 5.1 Typický denní workflow

1. **Ráno**:
   - Uživatel otevře aplikaci
   - Vidí dashboard s vizí a dnešními úkoly
   - Přidá nové úkoly na dnes
   - Zkontroluje buzerlístek a označí ranní aktivity

2. **Během dne**:
   - Označuje splněné úkoly
   - Přidává poznámky k rozvojovým plánům
   - Kontroluje nadcházející termíny

3. **Večer**:
   - Dokončí buzerlístek za dnešní den
   - Přesune nesplněné úkoly na zítra
   - Aktualizuje progress u dlouhodobých cílů
   - Reflektuje den

### 5.2 Týdenní workflow

- Review týdne (buzerlístek statistiky)
- Nastavení cílů na příští týden
- Kontrola strategických aktivit
- Přidání nových termínů

### 5.3 Měsíční workflow

- Review dlouhodobých cílů
- Aktualizace rozvojových plánů
- Přidání úspěchů do CV
- Kontrola bucket listu

---

## 6. MVP (Minimum Viable Product)

### 6.1 Must-have funkce pro verzi 1.0

1. **To-Do Today** - základní funkcionalita
2. **Buzerlístek** - tabulka s označováním
3. **Dlouhodobé cíle** - seznam s progress
4. **Hlídání termínů** - kalendář s upomínkami
5. **Dashboard** - základní přehled
6. **Data storage** - JSON save/load
7. **Vize a motto** - jednoduchý editor

### 6.2 Verze 2.0 (Nice-to-have)

1. Rozvojové plány - kompletní funkcionalita
2. Strategické aktivity
3. CV a úspěchy
4. Silné stránky
5. Bucket List
6. Statistiky a reporting
7. Export dat
8. Pokročilá vizualizace (grafy, charty)

---

## 7. Technické požadavky

### 7.1 Prohlížeče

- Chrome/Edge (poslední 2 verze)
- Firefox (poslední 2 verze)
- Safari (poslední 2 verze)

### 7.2 Responzivita

- Desktop: 1920x1080 (primární)
- Laptop: 1366x768
- Tablet: 768x1024 (optional v1.0)
- Mobile: 375x667 (optional v1.0)

### 7.3 Performance

- Načtení stránky < 2s
- Interakce < 100ms response time
- Velikost JSON souborů < 5MB (pro rychlé načítání)

---

## 8. Bezpečnost a Ochrana dat

### 8.1 Bezpečnost

- Data uložena lokálně v prohlížeči (LocalStorage/IndexedDB)
- Možnost exportu a zálohování
- Žádné citlivé údaje neposílat na server (single-user, offline-first)

### 8.2 Záloha

- Manuální export všech dat (JSON)
- Automatické lokální zálohy (každý den/týden)
- Instrukce pro cloud backup

---

## 9. Budoucí rozšíření (Post-MVP)

### 9.1 Verze 3.0+

- **Multi-user support**: Sdílení cílů s mentorem/koučem
- **Mobile app**: React Native verze
- **Notifikace**: Push notifications pro termíny a návyky
- **AI asistent**: Doporučení úkolů na základě cílů
- **Integrace**: Google Calendar, Trello, Notion
- **Analytics**: Pokročilé reporty a insights
- **Gamifikace**: Odznaky, streaky, achievementy
- **Dark mode**: Tmavý režim
- **Offline mode**: PWA s offline support
- **Cloud sync**: Automatická synchronizace mezi zařízeními

---

## 10. Success Metrics

### 10.1 KPI pro hodnocení úspěchu

- **Engagement**: Kolik dní za týden uživatel otevře aplikaci
- **Task completion rate**: % dokončených denních úkolů
- **Buzerlístek consistency**: % zelených buněk
- **Goal progress**: Průměrný progress na dlouhodobých cílech
- **User retention**: Používá aplikaci i po 30/60/90 dnech

---

## 11. Implementační timeline

### 11.1 Fáze 1: Příprava (1 týden)
- Výběr tech stacku
- Setup projektu
- Design mockupy

### 11.2 Fáze 2: Core features (3-4 týdny)
- To-Do Today
- Buzerlístek
- Dlouhodobé cíle
- Data layer (JSON storage)

### 11.3 Fáze 3: Rozšíření (2-3 týdny)
- Hlídání termínů
- Vize a motto
- Dashboard
- Styling a polish

### 11.4 Fáze 4: Testing & Launch (1 týden)
- Testování
- Bug fixing
- Deployment
- Dokumentace

**Celkový odhad: 7-9 týdnů**

---

## 12. Závěr

Tato funkční specifikace poskytuje komplexní plán pro vytvoření aplikace na osobní produktivitu. Klíčové je začít s MVP (verze 1.0) a iterativně přidávat funkce na základě skutečného používání.

### 12.1 Next Steps

1. ✅ Schválení funkční specifikace
2. Výběr konkrétního tech stacku
3. Vytvoření UI mockupů (Figma/design)
4. Setup projektu a první implementace
5. Iterativní vývoj podle MVP plánu

---

**Dokument vytvořen**: 2026-02-05
**Verze**: 1.0
**Autor**: Claude Code

**Zdroje**:
- [Konec prokrastinace - kniha](https://www.konec-prokrastinace.cz/kniha/)
- [Databáze knih - Konec prokrastinace](https://www.databazeknih.cz/knihy/konec-prokrastinace-162891)
