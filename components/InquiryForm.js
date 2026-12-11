"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { site } from "@/lib/site";

// Stejná služba a šablona EmailJS jako na původním webu.
const SERVICE_ID = "service_yud6uku";
const TEMPLATE_ID = "template_3tfq6rp";
const PUBLIC_KEY = "vOk1lRpgB82-cRXIH";

export default function InquiryForm() {
  const [status, setStatus] = useState("idle");

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const details = [
      data.date_from && `Příjezd: ${data.date_from}`,
      data.date_to && `Odjezd: ${data.date_to}`,
      data.persons && `Počet osob: ${data.persons}`,
    ].filter(Boolean);
    const message = [details.join("\n"), data.message].filter(Boolean).join("\n\n");

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          user_name: data.user_name,
          user_email: data.user_email,
          user_phone: data.user_phone,
          message,
        },
        { publicKey: PUBLIC_KEY }
      );
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Jméno
          <input type="text" name="user_name" autoComplete="name" required />
        </label>
        <label>
          E-mail
          <input type="email" name="user_email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Telefon
          <input type="tel" name="user_phone" autoComplete="tel" />
        </label>
        <label>
          Počet osob
          <input type="number" name="persons" min={site.capacity.min} max={site.capacity.max} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Příjezd
          <input type="date" name="date_from" />
        </label>
        <label>
          Odjezd
          <input type="date" name="date_to" />
        </label>
      </div>
      <label>
        Zpráva
        <textarea name="message" rows={4} />
      </label>
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Odesílám…" : "Odeslat poptávku"}
      </button>
      <p className="form-status" role="status">
        {status === "sent" && "Děkujeme, vaše poptávka byla odeslána. Ozveme se vám co nejdříve."}
        {status === "error" && (
          <>
            Poptávku se nepodařilo odeslat. Napište nám prosím na{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> nebo zavolejte na {site.contact.phone}.
          </>
        )}
      </p>
    </form>
  );
}
