import type { Metadata } from "next";
import { Mosaic } from "@/components/mosaic";
import { site } from "@/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const { email, phone, address } = site.contact;

  return (
    <section className="wrap grid items-center gap-12 pt-10 md:grid-cols-2 md:pt-16 lg:gap-20">
      <div>
        <h1 className="title-xl">{site.contactPage.title}</h1>
        <p className="lede mt-6">{site.contactPage.intro}</p>
        <div className="mt-10 flex flex-col items-start gap-2 text-2xl font-medium tracking-[-0.02em]">
          <a href={`mailto:${email}`} className="py-1.5 text-brand underline-offset-4 hover:underline">
            {email}
          </a>
          <a href={`tel:${phone.replaceAll(" ", "")}`} className="py-1.5 text-brand underline-offset-4 hover:underline">
            {phone}
          </a>
        </div>
        <address className="mt-6 not-italic text-muted">
          {address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      </div>
      <Mosaic seed={18} tiles={25} tilesOnPhone={10} className="grid-cols-5" />
    </section>
  );
}
