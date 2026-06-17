# AquaDry Pomoc

Przykładowa strona firmowa w `Next.js` dla firmy zajmującej się:

- osuszaniem mieszkań po zalaniach
- wyceną szkód
- pomocą przy zgłoszeniach ubezpieczeniowych

Projekt zawiera:

- stronę główną
- podstronę `/uslugi`
- podstronę `/kontakt`
- responsywny nagłówek i stopkę
- formularz kontaktowy wysyłający wiadomości przez `Resend`

## Konfiguracja

1. Zainstaluj zależności:

```bash
npm install
```

2. Skopiuj plik środowiskowy:

```bash
cp .env.example .env.local
```

3. Uzupełnij dane w:

- `src/lib/site.ts`
- `.env.local`

Wymagane zmienne:

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

## Uruchomienie lokalne

```bash
npm run dev
```

## Wdrożenie

Projekt jest przygotowany pod `Vercel`.

Dla `Cloudflare Pages` trzeba wdrożyć aplikację Next.js z obsługą funkcji serwerowych i ustawić te same zmienne środowiskowe dla formularza.
