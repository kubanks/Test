export const siteConfig = {
  name: "AquaDry Pomoc",
  domain: "https://twojadomena.pl",
  phone: "+48 000 000 000",
  email: "kontakt@twojadomena.pl",
  address: "ul. Przykładowa 12, 00-000 Warszawa",
  serviceArea: "Warszawa i okolice, dojazd 24/7",
  companyName: "AquaDry Pomoc sp. z o.o.",
  companyId: "NIP 000-000-00-00",
  heroStats: [
    { value: "24/7", label: "dyspozycyjność po zalaniu" },
    { value: "do 60 min", label: "czas reakcji w mieście" },
    { value: "99%", label: "spraw zakończonych z dokumentacją" }
  ],
  trustPoints: [
    "Szybka interwencja i przejrzysty plan działania",
    "Dokumentacja zdjęciowa oraz pomiarowa do dalszych etapów szkody",
    "Układ strony gotowy pod późniejsze podmiany prawdziwych zdjęć i danych"
  ],
  prices: [
    {
      title: "Oględziny i wstępna wycena",
      price: "od 250 zł",
      description: "Ocena szkody, plan osuszania, kosztorys dla właściciela lub ubezpieczyciela."
    },
    {
      title: "Osuszanie mieszkania po zalaniu",
      price: "od 900 zł",
      description: "Dobór urządzeń, monitoring wilgotności i raport końcowy z pomiarami."
    },
    {
      title: "Komplet dokumentów do ubezpieczyciela",
      price: "od 390 zł",
      description: "Zdjęcia, protokół szkody, opis prac i wsparcie przy zgłoszeniu roszczenia."
    }
  ],
  services: [
    {
      name: "Osuszanie po zalaniu",
      summary: "Szybkie obniżenie wilgotności ścian, podłóg i izolacji z pełnym monitoringiem postępu.",
      bullets: [
        "lokalizacja źródła zawilgocenia",
        "dobór osuszaczy i wentylacji",
        "raport pomiarowy przed i po pracach"
      ]
    },
    {
      name: "Wycena szkody i kosztorys",
      summary: "Przygotowanie jasnej wyceny prac i materiałów potrzebnych do przywrócenia lokalu do stanu sprzed szkody.",
      bullets: [
        "kosztorys dla właściciela lub zarządcy",
        "opis zakresu prac naprawczych",
        "wersja do zgłoszenia szkody"
      ]
    },
    {
      name: "Pomoc ubezpieczeniowa",
      summary: "Wsparcie w zebraniu dokumentów i uporządkowaniu informacji potrzebnych przy likwidacji szkody.",
      bullets: [
        "protokół i opis zdarzenia",
        "zestawienie kosztów i zdjęć",
        "konsultacja dalszych kroków"
      ]
    }
  ],
  showcaseImages: [
    {
      src: "/placeholders/hero-showcase.svg",
      alt: "Przykładowe miejsce na zdjęcie realizacji osuszania",
      title: "Zdjęcie realizacji",
      description: "To miejsce jest przygotowane pod prawdziwe zdjęcia z interwencji lub efektów po osuszeniu."
    },
    {
      src: "/placeholders/interior-before.svg",
      alt: "Przykładowe miejsce na zdjęcie wnętrza po zalaniu",
      title: "Stan przed pracami",
      description: "Możesz tu pokazać zalane pomieszczenie, ślady wilgoci albo etap oględzin."
    },
    {
      src: "/placeholders/interior-after.svg",
      alt: "Przykładowe miejsce na zdjęcie efektu po osuszeniu",
      title: "Efekt po osuszeniu",
      description: "Dobre miejsce na zdjęcie końcowe, raport pomiarowy albo uporządkowane wnętrze."
    }
  ],
  collectedData: [
    "imię i nazwisko",
    "numer telefonu",
    "adres e-mail",
    "zakres oczekiwanej pomocy",
    "opis szkody lub zgłoszenia"
  ]
} as const;
