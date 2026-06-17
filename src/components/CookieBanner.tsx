"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "aquadry-cookie-choice";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choice = window.localStorage.getItem(STORAGE_KEY);
    setVisible(!choice);
  }, []);

  function saveChoice(value: "accepted" | "essential") {
    window.localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <aside className="cookie-banner" aria-label="Informacja o plikach cookies">
      <div>
        <p className="cookie-title">Informacja o cookies</p>
        <p className="cookie-copy">
          Ta wersja strony pokazowej korzysta wyłącznie z niezbędnych mechanizmów technicznych
          potrzebnych do działania formularza i zapamiętania Twojej decyzji o cookies. Szczegóły
          opisaliśmy w{" "}
          <Link href="/polityka-cookies">
            polityce cookies
          </Link>{" "}
          i{" "}
          <Link href="/polityka-prywatnosci">
            polityce prywatności
          </Link>
          .
        </p>
      </div>

      <div className="cookie-actions">
        <button type="button" className="secondary-button" onClick={() => saveChoice("essential")}>
          Tylko niezbędne
        </button>
        <button type="button" className="primary-button" onClick={() => saveChoice("accepted")}>
          Rozumiem
        </button>
      </div>
    </aside>
  );
}
