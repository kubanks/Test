import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Polityka cookies"
};

export default function CookiesPolicyPage() {
  return (
    <section className="section page-shell legal-shell">
      <div className="container legal-layout">
        <div className="legal-intro">
          <p className="eyebrow">Dokumenty</p>
          <h1>Polityka cookies</h1>
          <p className="page-copy">
            Ta wersja strony nie korzysta z rozbudowanej analityki ani reklam. Dokument opisuje
            podstawowe pliki i mechanizmy techniczne potrzebne do działania wersji pokazowej.
          </p>
        </div>

        <div className="legal-card">
          <section className="legal-section">
            <h2>1. Czym są cookies</h2>
            <p>
              Cookies to niewielkie informacje zapisywane na urządzeniu użytkownika w związku z
              korzystaniem ze strony internetowej. Mogą wspierać działanie serwisu, bezpieczeństwo i
              zapamiętywanie wybranych ustawień.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Jakie mechanizmy są używane na tej stronie</h2>
            <p>W obecnej wersji strony wykorzystywane są wyłącznie rozwiązania techniczne:</p>
            <ul className="legal-list">
              <li>zapamiętanie decyzji użytkownika dotyczącej komunikatu o cookies,</li>
              <li>obsługa działania formularza kontaktowego,</li>
              <li>podstawowe mechanizmy wymagane do prawidłowego działania strony.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Cookies niezbędne</h2>
            <p>
              Niezbędne pliki lub mechanizmy techniczne są używane wyłącznie po to, aby strona działała
              poprawnie, a użytkownik nie widział tego samego komunikatu przy każdej wizycie.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Analityka i marketing</h2>
            <p>
              W tej wersji pokazowej nie włączono narzędzi analitycznych ani marketingowych. Jeśli
              zostaną dodane w przyszłości, politykę cookies warto rozszerzyć o konkretne nazwy
              usług, czas przechowywania i sposób zarządzania zgodami.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Zarządzanie ustawieniami</h2>
            <p>
              Użytkownik może ograniczyć lub usunąć cookies z poziomu ustawień swojej przeglądarki.
              Zmiana ustawień może wpłynąć na niektóre funkcje strony.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Więcej informacji</h2>
            <p>
              Informacje dotyczące przetwarzania danych osobowych znajdują się w dokumencie{" "}
              <Link href="/polityka-prywatnosci">Polityka prywatności</Link>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
