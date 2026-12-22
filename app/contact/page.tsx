import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageTop } from "@/components/page-top";
import { site } from "@/site";

export const metadata: Metadata = { title: "Contact" };

const link = "inline-block py-2 text-xl font-medium text-brand underline-offset-4 hover:underline";

export default function ContactPage() {
  const { email, phone, address } = site.contact;

  return (
    <>
      <PageTop title={site.contactPage.title} intro={site.contactPage.intro} />
      <div className="wrap mt-14">
        <ContactForm />
        <div className="mt-14 text-center">
          <p className="text-muted">Rather write or call yourself?</p>
          <p className="mt-2 flex flex-wrap justify-center gap-x-8">
            <a href={`mailto:${email}`} className={link}>
              {email}
            </a>
            <a href={`tel:${phone.replaceAll(" ", "")}`} className={link}>
              {phone}
            </a>
          </p>
          <address className="mt-4 not-italic text-muted">{address.join(", ")}</address>
        </div>
      </div>
    </>
  );
}
