# Math Hub (math-prep-hub)

Aplicație web pentru meditații de matematică: ore live direct în aplicație, resurse organizate, teste cronometrate, progresul fiecărui elev și un asistent AI care răspunde pe baza materialelor profesorului.

Pregătire pentru gimnaziu, liceu, **Evaluarea Națională** și **Bacalaureat**.

## Ce face aplicația

- **Două roluri:** profesorul organizează și modifică totul; elevii doar văd și folosesc.
- **Ore live în aplicație:** profesorul pornește ora, elevii intră cu un clic. Fără linkuri Google Meet.
- **Resurse:** fișe, formule și teste, organizate pe clase și capitole, mereu la îndemână.
- **Progres:** fiecare elev vede cât din materie a parcurs și cât mai are.
- **Teste cronometrate:** profesorul le creează, le corectează și încarcă punctajul.
- **Asistent AI:** elevul pune o întrebare, primește explicația, un exemplu de aplicare și află în ce material se găsește informația.

## Etape

| Etapă | Ce conține | Stare |
| --- | --- | --- |
| 1 | Fundația: design, login, roluri profesor/elev, panouri | ✅ gata |
| 2 | Resurse (încărcare, organizare, formule matematice) | în curând |
| 3 | Progres pe capitole + lista de elevi | în curând |
| 4 | Teste cronometrate și punctaje | în curând |
| 5 | Ore video live în aplicație | în curând |
| 6 | Asistent AI peste materiale | în curând |

## Tehnologii

- **Next.js + TypeScript** (aplicația web)
- **Tailwind CSS** (design)
- **Supabase** (conturi, bază de date, fișiere)
- **Vercel** (publicare online, mai târziu)

---

## Cum pornești aplicația pe calculator (Windows)

### Pasul 1. Instalează programele necesare (o singură dată)

1. **Node.js:** intră pe [nodejs.org](https://nodejs.org), descarcă varianta **LTS** și instalează (Next, Next, Finish).
2. **Git:** intră pe [git-scm.com/download/win](https://git-scm.com/download/win), descarcă și instalează cu setările implicite.
3. (Opțional, recomandat) **Visual Studio Code:** [code.visualstudio.com](https://code.visualstudio.com), ca să vezi fișierele proiectului.

### Pasul 2. Descarcă proiectul

1. Apasă tasta **Windows**, scrie `PowerShell` și deschide-l.
2. Copiază pe rând comenzile de mai jos (clic dreapta lipește textul) și apasă **Enter** după fiecare:

```powershell
cd $HOME\Documents
git clone https://github.com/mariasarosi/math-prep-hub.git
cd math-prep-hub
npm install
```

`npm install` durează un minut sau două. E normal să apară mult text.

### Pasul 3. Pornește aplicația

```powershell
npm run dev
```

Deschide în browser adresa **http://localhost:3000**. Gata!

Pentru a opri aplicația, întoarce-te în PowerShell și apasă **Ctrl + C**.

Data viitoare îți trebuie doar:

```powershell
cd $HOME\Documents\math-prep-hub
npm run dev
```

### Mod demo

Până legi Supabase (pasul următor), pe pagina de login apare **Mod demo**: alegi „Profesor” sau „Elev” și vezi cum arată aplicația pentru fiecare. Nu se salvează nimic.

---

## Legarea conturilor reale (Supabase)

Fă asta când vrei ca elevii să își facă cont.

1. Creează un cont gratuit pe [supabase.com](https://supabase.com) și apasă **New project**. Alege un nume (de exemplu `math-hub`), o parolă pentru baza de date și regiunea **Central EU (Frankfurt)**.
2. În proiect, mergi la **SQL Editor → New query**. Deschide fișierul [`supabase/migrations/0001_profiles.sql`](supabase/migrations/0001_profiles.sql), copiază tot conținutul, lipește-l acolo și apasă **Run**.
3. Mergi la **Project Settings → API Keys**. Ai nevoie de:
   - **Project URL** (arată ca `https://xxxx.supabase.co`, îl găsești și în **Data API**)
   - **Publishable key** (începe cu `sb_publishable_`; dacă vezi doar cheia **anon**, o poți folosi pe aceea)
4. În folderul proiectului, fă o copie a fișierului `.env.example` și numește-o `.env.local`. Deschide-o (de exemplu cu VS Code sau Notepad) și pune valorile tale:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

   Fișierul `.env.local` rămâne doar pe calculatorul tău și nu se urcă pe GitHub.
5. Oprește aplicația (**Ctrl + C**) și pornește-o din nou cu `npm run dev`.

### Cum devii profesor

Orice cont nou este automat **elev** (ca nimeni să nu își poată da singur drepturi de profesor).

1. Creează-ți cont în aplicație pe pagina **Creează cont** și confirmă emailul.
2. În Supabase, mergi la **SQL Editor → New query**, scrie (cu emailul tău) și apasă **Run**:

   ```sql
   update public.profiles set role = 'profesor' where email = 'emailul-tau@exemplu.ro';
   ```

3. Ieși din cont și intră din nou. Acum vezi panoul de profesor și pagina **Elevi**.

---

## Structura proiectului (pentru curioși)

```
src/
  app/
    page.tsx            → pagina de prezentare
    (auth)/login        → intrare în cont
    (auth)/inregistrare → cont nou de elev
    panou/              → panoul după login (acasă, ora live, resurse, teste, progres, asistent AI, elevi)
    auth/actions.ts     → logare, înregistrare, ieșire, mod demo
  components/           → bucăți de design refolosite (logo, meniu, carduri)
  lib/auth.ts           → cine e logat și ce rol are
  lib/supabase/         → legătura cu Supabase
  proxy.ts              → trimite la login pe cine nu e logat
supabase/migrations/    → structura bazei de date (SQL)
```

## Comenzi utile

| Comandă | Ce face |
| --- | --- |
| `npm run dev` | pornește aplicația pe http://localhost:3000 |
| `npm run build` | verifică dacă aplicația se construiește fără erori |
| `npm run lint` | verifică codul |
