# SeniorCare RO

Platformă practică de matching pentru îngrijire la domiciliu a seniorilor în România.

## Problema reală

România are ~3.9 milioane de persoane de peste 65 de ani (20.5% din populație). Există doar ~35.000 de locuri în cămine licențiate — un deficit uriaș (estimat 200.000+). Peste 1.3 milioane de seniori locuiesc singuri. Familia este principalul furnizor de îngrijire, dar mulți copii lucrează sau sunt în străinătate. Îngrijitorii la domiciliu sunt pe lista ocupațiilor deficitare.

Cererea depășește oferta formală. Platformele existente sunt rare sau neîncrezătoare.

## Soluția

O platformă simplă, de încredere, care conectează familiile cu îngrijitori verificați.

- Profiluri verificate (ID, referințe, background basic)
- Postare cerere / oferte
- Booking și plată securizată
- Recenzii reale
- Focus pe orașe mari: București, Cluj, Timișoara, Iași

## Monetizare

- Comision 12-15% pe fiecare rezervare reușită
- Abonament lunar pentru îngrijitori (profil evidențiat)
- Pachete pentru agenții de îngrijire

## Plan de acțiune (30/60/90 zile)

### Zilele 1-30: Validare
1. Interviuri cu 10 familii și 10 îngrijitori din București.
2. Landing page + formular de așteptare.
3. Grup WhatsApp / Facebook pentru early users.
4. Verificare legală de bază (GDPR, contracte simple).

### Zilele 31-60: MVP
1. Deploy acest repo pe Vercel + Supabase.
2. 20 îngrijitori verificați manual.
3. Primele 10 rezervări (fără comision inițial).
4. Colectare feedback și recenzii.

### Zilele 61-90: Scale
1. Extindere în Cluj și Timișoara.
2. Integrare plăți (Stripe sau Netopia).
3. Parteneriate cu asociații de pensionari.
4. Marketing local (Facebook groups, Google Ads).

## Stack tehnic (KISS + enterprise-ready)

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Supabase (Auth, Database, Storage) — scalabil, free tier suficient la început
- Vercel pentru deploy (un click)

## Deploy rapid

1. Clonează repo-ul
2. `npm install`
3. Creează proiect Supabase, copiază cheile în `.env.local`
4. `npm run dev`
5. Deploy pe Vercel, setează env vars

## Structură

- `app/` — pagini și layout
- `lib/supabase.ts` — client
- Extensibil pentru dashboard, booking, admin

Acest cod este un foundation curat. Adaugă tabele în Supabase (users, caregivers, requests, bookings) și rutele necesare. Arhitectura rămâne simplă și reutilizabilă.

## Următorii pași tehnici

- Schema DB în Supabase
- Auth flow complet
- Formular postare cerere
- Dashboard îngrijitor
- Sistem de recenzii

Construit pentru a fi util, nu complicat. Rezolvă o problemă reală cu cerere mare.