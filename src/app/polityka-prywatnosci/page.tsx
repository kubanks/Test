import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Polityka prywatności"
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section page-shell legal-shell">
      <div className="container legal-layout">
        <div className="legal-intro">
          <p className="eyebrow">Dokumenty</p>
          <h1>Polityka prywatności</h1>
          <p className="page-copy">
            Poniższa treść jest przygotowana jako uporządkowana baza dla strony pokazowej. Przed
            publikacją warto uzupełnić końcowe dane administratora, listę narzędzi i potwierdzić
            treść z osobą odpowiedzialną za zgodność formalną.
          </p>
        </div>

        <div className="legal-card">
          <section className="legal-section">
            <h2>1. Administrator danych</h2>
            <p>
              Administratorem danych jest {siteConfig.companyName}, {siteConfig.address},{" "}
              {siteConfig.companyId}. W sprawach dotyczących danych osobowych kontakt odbywa się pod
              adresem <strong>{siteConfig.email}</strong> lub telefonicznie:{" "}
              <strong>{siteConfig.phone}</strong>.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Jakie dane są zbierane</h2>
            <p>W formularzu kontaktowym strona zbiera wyłącznie dane podane przez użytkownika:</p>
            <ul className="legal-list">
              {siteConfig.collectedData.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Cel przetwarzania</h2>
            <p>Dane są przetwarzane w celu:</p>
            <ul className="legal-list">
              <li>obsługi zapytania przesłanego przez formularz,</li>
              <li>udzielenia odpowiedzi i przygotowania kontaktu zwrotnego,</li>
              <li>przedstawienia zakresu pomocy lub wstępnej oferty, jeśli wynika to ze zgłoszenia.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Podstawa przetwarzania</h2>
            <p>
              Dane są przetwarzane na podstawie działań podjętych na żądanie osoby, której dane
              dotyczą, przed zawarciem umowy, a także na podstawie zgody wyrażonej przy wysłaniu
              formularza kontaktowego.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Okres przechowywania</h2>
            <p>
              Dane są przechowywane przez czas niezbędny do obsługi zapytania, dalszego kontaktu lub
              przygotowania oferty, a następnie przez okres wynikający z uzasadnionych potrzeb
              organizacyjnych albo obowiązków prawnych.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Odbiorcy danych</h2>
            <p>
              Dane mogą być przekazywane podmiotom wspierającym obsługę strony i komunikacji,
              wyłącznie w zakresie niezbędnym do działania formularza, hostingu lub wysyłki
              wiadomości. W tej wersji strony formularz jest przygotowany technicznie pod integrację
              z usługą do obsługi e-maili.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Prawa użytkownika</h2>
            <p>Osobie, której dane dotyczą, przysługuje prawo do:</p>
            <ul className="legal-list">
              <li>dostępu do danych,</li>
              <li>sprostowania danych,</li>
              <li>usunięcia danych,</li>
              <li>ograniczenia przetwarzania,</li>
              <li>wniesienia sprzeciwu,</li>
              <li>złożenia skargi do właściwego organu nadzorczego.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>8. Powiązane dokumenty</h2>
            <p>
              Zasady działania plików cookies opisano w dokumencie{" "}
              <Link href="/polityka-cookies">Polityka cookies</Link>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
