"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      if (!res.ok) {
        const data: { error?: string } = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Unable to send your message.");
      }
      setStatus("success");
      formElement.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email rdbyreina@gmail.com."
      );
    }
  }

  const field =
    "mt-1 w-full rounded-sm border border-black/10 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold";

  if (status === "success") {
    return (
      <div className="rounded-sm bg-champagne/40 p-6">
        <p className="font-serif text-xl">Message sent</p>
        <p className="mt-2 text-sm text-warm-gray">
          We&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="text-xs uppercase tracking-widest">
        Name *
        <input name="name" required className={field} />
      </label>
      <label className="text-xs uppercase tracking-widest">
        Email *
        <input name="email" type="email" required className={field} />
      </label>
      <label className="text-xs uppercase tracking-widest">
        Phone
        <input name="phone" type="tel" className={field} />
      </label>
      <label className="text-xs uppercase tracking-widest">
        Subject *
        <input name="subject" required className={field} />
      </label>
      <label className="text-xs uppercase tracking-widest">
        Message *
        <textarea name="message" required rows={5} className={field} />
      </label>
      {status === "error" && (
        <p className="text-sm text-red-700">{errorMessage}</p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-sm bg-charcoal py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory disabled:opacity-50"
      >
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
