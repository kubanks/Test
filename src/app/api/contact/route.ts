import { NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const contactToEmail = process.env.CONTACT_TO_EMAIL;
const contactFromEmail = process.env.CONTACT_FROM_EMAIL;

const resend = resendApiKey ? new Resend(resendApiKey) : null;

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
  consentPrivacy?: boolean;
  consentContact?: boolean;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ message: "Nieprawidłowe dane formularza." }, { status: 400 });
  }

  const name = body.name?.trim() || "";
  const phone = body.phone?.trim() || "";
  const email = body.email?.trim() || "";
  const service = body.service?.trim() || "";
  const message = body.message?.trim() || "";
  const consentPrivacy = body.consentPrivacy === true;
  const consentContact = body.consentContact === true;

  if (!name || !phone || !email || !service || !message) {
    return NextResponse.json(
      { message: "Uzupełnij wszystkie pola formularza." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ message: "Podaj poprawny adres e-mail." }, { status: 400 });
  }

  if (!consentPrivacy || !consentContact) {
    return NextResponse.json(
      { message: "Aby wysłać formularz, zaakceptuj wymagane zgody." },
      { status: 400 }
    );
  }

  if (!resend || !contactToEmail || !contactFromEmail) {
    return NextResponse.json(
      {
        message:
          "Formularz nie został jeszcze skonfigurowany. Uzupełnij zmienne środowiskowe Resend."
      },
      { status: 500 }
    );
  }

  try {
    await resend.emails.send({
      from: contactFromEmail,
      to: contactToEmail,
      replyTo: email,
      subject: `Nowe zgłoszenie: ${service}`,
      text: [
        `Imię i nazwisko: ${name}`,
        `Telefon: ${phone}`,
        `E-mail: ${email}`,
        `Zakres pomocy: ${service}`,
        `Zgoda na politykę prywatności: ${consentPrivacy ? "tak" : "nie"}`,
        `Zgoda na kontakt zwrotny: ${consentContact ? "tak" : "nie"}`,
        "",
        "Opis sytuacji:",
        message
      ].join("\n")
    });

    return NextResponse.json({
      message: "Wiadomość została wysłana. Skontaktujemy się najszybciej jak to możliwe."
    });
  } catch {
    return NextResponse.json(
      { message: "Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę." },
      { status: 500 }
    );
  }
}
