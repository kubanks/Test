import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SectionIntro } from "@/components/SectionIntro";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy-panel">
            <p className="eyebrow">Pomoc po zalaniu 24/7</p>
            <h1>Osuszanie mieszkań, wyceny szkód i wsparcie przy zgłoszeniach ubezpieczeniowych.</h1>
            <p className="hero-copy">
              Reagujemy szybko, ograniczamy skutki zalania i przygotowujemy czytelne dokumenty,
              które pomagają uporządkować sprawę z ubezpieczycielem.
            </p>
            <div className="trust-list">
              {siteConfig.trustPoints.map((point) => (
                <div className="trust-pill" key={point}>
                  {point}
                </div>
              ))}
            </div>
            <div className="hero-actions">
              <Link href="/kontakt" className="primary-button">
                Zgłoś szkodę
              </Link>
              <Link href="/uslugi" className="secondary-button">
                Zobacz usługi
              </Link>
            </div>
          </div>

          <div className="hero-side">
            <article className="showcase-card showcase-card-large">
              <div className="showcase-media">
                <img
                  src={siteConfig.showcaseImages[0].src}
                  alt={siteConfig.showcaseImages[0].alt}
                  className="showcase-image"
                />
              </div>
              <div className="showcase-copy">
                <p className="eyebrow">Miejsce na zdjęcie</p>
                <h3>{siteConfig.showcaseImages[0].title}</h3>
                <p>{siteConfig.showcaseImages[0].description}</p>
              </div>
            </article>

            <aside className="hero-card">
              <p className="eyebrow">Dane kontaktowe</p>
              <ul className="contact-list">
                <li>
                  <span>Telefon</span>
                  <strong>{siteConfig.phone}</strong>
                </li>
                <li>
                  <span>E-mail</span>
                  <strong>{siteConfig.email}</strong>
                </li>
                <li>
                  <span>Adres</span>
                  <strong>{siteConfig.address}</strong>
                </li>
                <li>
                  <span>Obsługa</span>
                  <strong>{siteConfig.serviceArea}</strong>
                </li>
              </ul>
            </aside>
          </div>
        </div>

        <div className="container stats-grid">
          {siteConfig.heroStats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Jak pomagamy"
            title="Kompleksowa obsługa szkody po zalaniu"
            description="Strona została ułożona tak, aby klient od razu widział zakres usług, orientacyjne ceny i szybki sposób kontaktu."
          />

          <div className="service-grid">
            {siteConfig.services.map((service) => (
              <article className="service-card" key={service.name}>
                <div className="service-card-top">
                  <span className="service-badge">Usługa</span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                <ul>
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            eyebrow="Sekcja pokazowa"
            title="Gotowe miejsca na zdjęcia realizacji"
            description="Na start dodałem estetyczne obrazy zastępcze, dzięki czemu sekcje wizualne wyglądają pełnie nawet bez prawdziwych fotografii."
          />

          <div className="showcase-grid">
            {siteConfig.showcaseImages.slice(1).map((image) => (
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
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Orientacyjne wyceny"
            title="Przejrzyste widełki cenowe"
            description="Końcowa cena zależy od skali zalania, metrażu i czasu pracy urządzeń, ale użytkownik od razu dostaje sensowny punkt odniesienia."
          />

          <div className="pricing-grid">
            {siteConfig.prices.map((item) => (
              <article className="price-card" key={item.title}>
                <p className="price-value">{item.price}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-accent">
        <div className="container split-panel">
          <div>
            <SectionIntro
              eyebrow="Pomoc z ubezpieczeniem"
              title="Dokumentacja, która porządkuje proces"
              description="Poza samym osuszaniem firma może przygotować materiały pomocne przy zgłoszeniu szkody: opisy, pomiary, zdjęcia i kosztorys."
            />
            <div className="steps">
              <div>
                <strong>1. Oględziny</strong>
                <p>Ocena skali szkody i określenie pilnych działań.</p>
              </div>
              <div>
                <strong>2. Osuszanie i pomiary</strong>
                <p>Prace techniczne z bieżącą kontrolą poziomu wilgoci.</p>
              </div>
              <div>
                <strong>3. Dokumenty do szkody</strong>
                <p>Zestaw materiałów potrzebnych do dalszej obsługi sprawy.</p>
              </div>
            </div>
          </div>

          <div className="contact-panel">
            <p className="eyebrow">Szybki kontakt</p>
            <h2>Zostaw zgłoszenie</h2>
            <p>
              Formularz ma już miejsce na zgody, informację o zakresie zbieranych danych i jest
              przygotowany pod dalsze podpięcie realnej obsługi wiadomości.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
