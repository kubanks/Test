import type { Metadata } from "next";
import Link from "next/link";
import { SectionIntro } from "@/components/SectionIntro";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Usługi"
};

export default function ServicesPage() {
  return (
    <section className="section page-shell">
      <div className="container">
        <SectionIntro
          eyebrow="Podstrona usług"
          title="Zakres działań po zalaniu"
          description="Podstrona rozwija ofertę bez przeciążania strony głównej. Zostawiłem też miejsce na zdjęcia realizacji, żeby oferta wyglądała bardziej przekonująco już na etapie wersji pokazowej."
        />

        <div className="showcase-grid showcase-grid-compact">
          {siteConfig.showcaseImages.map((image) => (
            <article className="showcase-card" key={image.title}>
              <div className="showcase-media">
                <img src={image.src} alt={image.alt} className="showcase-image" />
              </div>
              <div className="showcase-copy">
                <h3>{image.title}</h3>
                <p>{image.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="detail-grid">
          {siteConfig.services.map((service) => (
            <article className="detail-card" key={service.name}>
              <h2>{service.name}</h2>
              <p>{service.summary}</p>
              <ul>
                {service.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="cta-banner">
          <div>
            <p className="eyebrow">Potrzebna szybka wycena?</p>
            <h2>Przygotuj stronę pod realne dane firmy i uruchom formularz w kilka minut.</h2>
          </div>
          <Link href="/kontakt" className="primary-button">
            Przejdź do kontaktu
          </Link>
        </div>
      </div>
    </section>
  );
}
