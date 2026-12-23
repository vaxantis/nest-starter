"use client";

import { site } from "@/site";

const field = "mt-2 block w-full rounded-md border border-ink/50 bg-paper px-4 py-3 text-base";

/** Writes the email in the visitor's own mail app, so the site needs no server or account. */
export function ContactForm() {
  function openEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Hello from ${data.get("name")}`);
    const body = encodeURIComponent(String(data.get("message")).replace(/\r?\n/g, "\r\n"));
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={openEmail} className="space-y-5">
      <label className="block font-medium">
        Your name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block font-medium">
        Your message
        <textarea name="message" required rows={6} className={field} />
      </label>
      <button type="submit" className="button button-accent w-full">
        Open in my email app
      </button>
    </form>
  );
}
