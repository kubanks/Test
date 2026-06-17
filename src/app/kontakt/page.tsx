import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt"
};

export default function ContactPage() {
  return (
    <section className="section page-shell">
      <div className="container contact-page-grid">
        <div>
          <p className="eyebrow">Kontakt</p>
          <h1>Skontaktuj się z nami</h1>
          <p className="page-copy">
            Układ kontaktu został przygotowany tak, żeby wyglądał wiarygodnie także przed
            uzupełnieniem prawdziwych materiałów. Masz tu osobne miejsce na dane firmy, formularz,
            zgody i treści informacyjne.
          </p>

          <div className="contact-info-card">
            <div>
              <span>Telefon</span>
              <strong>{siteConfig.phone}</strong>
            </div>
            <div>
              <span>E-mail</span>
              <strong>{siteConfig.email}</strong>
            </div>
            <div>
              <span>Adres</span>
              <strong>{siteConfig.address}</strong>
            </div>
            <div>
              <span>Obszar działania</span>
              <strong>{siteConfig.serviceArea}</strong>
            </div>
          </div>

          <article className="showcase-card inline-showcase">
            <div className="showcase-media">
              <img
                src={siteConfig.showcaseImages[1].src}
                alt={siteConfig.showcaseImages[1].alt}
                className="showcase-image"
              />
            </div>
            <div className="showcase-copy">
              <p className="eyebrow">Miejsce na zdjęcie</p>
              <h3>Wizualne uzupełnienie sekcji kontaktowej</h3>
              <p>
                Możesz tu później wstawić zdjęcie zespołu, samochodu serwisowego albo przykładowej
                realizacji.
              </p>
            </div>
          </article>
        </div>

        <div className="contact-panel">
          <p className="eyebrow">Formularz</p>
          <h2>Napisz do nas</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
