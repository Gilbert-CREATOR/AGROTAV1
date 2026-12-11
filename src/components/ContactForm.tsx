"use client";

import { FormEvent, useState } from "react";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = `Hola AGROTAV, soy ${name}.\n\n${message}`;
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-[24px] bg-white p-6 shadow-[0_16px_50px_rgba(24,51,38,.06)]">
      <label className="block text-sm font-bold text-[#183326]" htmlFor="contact-name">
        Nombre
        <input id="contact-name" required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-xl border border-[#183326]/15 px-4 py-3 font-normal outline-none focus:border-[#43a536]" />
      </label>
      <label className="block text-sm font-bold text-[#183326]" htmlFor="contact-message">
        Mensaje
        <textarea id="contact-message" required rows={5} value={message} onChange={(event) => setMessage(event.target.value)} className="mt-2 w-full resize-y rounded-xl border border-[#183326]/15 px-4 py-3 font-normal outline-none focus:border-[#43a536]" />
      </label>
      <button type="submit" className="w-full rounded-full bg-[#43a536] px-5 py-3 text-sm font-bold text-white hover:bg-[#183326]">
        Continuar por WhatsApp
      </button>
    </form>
  );
}
