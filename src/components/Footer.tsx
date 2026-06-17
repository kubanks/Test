import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">Kontakt</p>
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.email}</p>
          <p>{siteConfig.address}</p>
          <p>{siteConfig.companyId}</p>
        </div>
        <div>
          <p className="eyebrow">Usługi</p>
          <p>Osuszanie mieszkań po zalaniu</p>
          <p>Wycena szkód i kosztorysy</p>
          <p>Pomoc przy zgłoszeniach ubezpieczeniowych</p>
        </div>
        <div>
          <p className="eyebrow">Nawigacja</p>
          <p>
            <Link href="/">Strona główna</Link>
          </p>
          <p>
            <Link href="/uslugi">Podstrona usług</Link>
          </p>
          <p>
            <Link href="/kontakt">Formularz kontaktowy</Link>
          </p>
          <p>
            <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
          </p>
          <p>
            <Link href="/polityka-cookies">Polityka cookies</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
