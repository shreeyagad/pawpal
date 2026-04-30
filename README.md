# PawPal

Mobile app for pet owners to track records, health, appointments, and supplies.

## Stack

- **Expo (React Native)** + **TypeScript** — cross-platform iOS/Android client
- **Expo Router** — file-based navigation in `app/`
- **Supabase** — Postgres, auth, storage; Edge Functions and Realtime reserved for v2/v3

## Roadmap

- **v1 (MVP):** Pets, Health, Appointments, Supplies
- **v2:** AI chat assistant
- **v3:** Social — friends and messaging

## Setup

```bash
npm install
cp .env.example .env
# fill in EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY
```

## Run

```bash
npm run ios       # iOS Simulator
npm run android   # Android Emulator
npm run web       # Web (development)
npm start         # Show QR code for Expo Go on a device
```

## Project layout

```
app/                  Expo Router screens
  (tabs)/             Tabbed MVP sections
    index.tsx         Pets
    health.tsx        Health
    appointments.tsx  Appointments
    supplies.tsx      Supplies
components/           Shared UI (themed-text, themed-view, empty-state, ...)
constants/theme.ts    Color and font tokens
hooks/                Theme hooks
lib/supabase.ts       Supabase client (reads EXPO_PUBLIC_SUPABASE_* env vars)
types/index.ts        Domain types (Pet, HealthRecord, Appointment, Supply)
```

## Scripts

- `npm run typecheck` — `tsc --noEmit`
- `npm run lint` — `expo lint`
