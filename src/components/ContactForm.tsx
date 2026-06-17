"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

type FormState = {
  status: "idle" | "loading" | "success" | "error";
  message: string;
};

const initialState: FormState = {
  status: "idle",
  message: ""
};

export function ContactForm() {
  const [state, setState] = useState<FormState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ status: "loading", message: "Wysyłanie wiadomości..." });

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      service: String(formData.get("service") ?? ""),
      message: String(formData.get("message") ?? ""),
      consentPrivacy: formData.get("consentPrivacy") === "on",
      consentContact: formData.get("consentContact") === "on"
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Nie udało się wysłać formularza.");
      }

      form.reset();
      setState({
        status: "success",
        message: data.message || "Dziękujemy. Oddzwonimy możliwie szybko."
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Wystąpił błąd. Spróbuj ponownie za chwilę.";
      setState({ status: "error", message });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-grid">
        <label>
          Imię i nazwisko
          <input name="name" type="text" placeholder="Jan Kowalski" required />
        </label>
        <label>
          Numer telefonu
          <input name="phone" type="tel" placeholder="+48 500 000 000" required />
        </label>
      </div>

      <div className="field-grid">
        <label>
          E-mail
          <input name="email" type="email" placeholder="jan@firma.pl" required />
        </label>
        <label>
          Zakres pomocy
          <select name="service" defaultValue="Osuszanie po zalaniu" required>
            <option>Osuszanie po zalaniu</option>
            <option>Wycena szkody</option>
            <option>Pomoc ubezpieczeniowa</option>
            <option>Kompleksowa obsługa</option>
          </select>
        </label>
      </div>

      <label>
        Opis sytuacji
        <textarea
          name="message"
          rows={6}
          placeholder="Opisz, co się stało, kiedy doszło do zalania i jak pilna jest interwencja."
          required
        />
      </label>

      <div className="form-data-note">
        <p className="form-note-title">Jakie dane zbieramy w tym formularzu?</p>
        <ul className="form-data-list">
          {siteConfig.collectedData.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="form-note-copy">
          Dane są wykorzystywane wyłącznie do obsługi zgłoszenia, kontaktu zwrotnego i przygotowania
          odpowiedzi na Twoją wiadomość.
        </p>
      </div>

      <label className="consent-row">
        <input name="consentPrivacy" type="checkbox" required />
        <span>
          Zapoznałem(-am) się z{" "}
          <Link href="/polityka-prywatnosci">polityką prywatności</Link> i wiem, kto jest
          administratorem danych oraz w jakim celu są przetwarzane.
        </span>
      </label>

      <label className="consent-row">
        <input name="consentContact" type="checkbox" required />
        <span>
          Wyrażam zgodę na kontakt w sprawie mojego zgłoszenia za pomocą telefonu lub e-maila,
          zgodnie z treścią formularza.
        </span>
      </label>

      <button type="submit" className="primary-button" disabled={state.status === "loading"}>
        {state.status === "loading" ? "Wysyłanie..." : "Wyślij zgłoszenie"}
      </button>

      {state.status !== "idle" ? (
        <p className={`form-message ${state.status}`} aria-live="polite">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
