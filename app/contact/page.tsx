import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageTop } from "@/components/page-top";
import { site } from "@/site";

export const metadata: Metadata = { title: "Contact", description: site.contactPage.intro };

const link = "block break-words py-2 text-xl font-semibold tracking-[-0.03em] decoration-accent decoration-4 underline-offset-4 hover:underline";

export default function ContactPage() {
  const { email, phone, address } = site.contact;

  return (
    <>
      <PageTop title={site.contactPage.title} intro={site.contactPage.intro} />
      <div className="dots px-4 py-14 md:py-20">
        <div className="mx-auto max-w-[36rem] rounded-xl border border-ink/15 bg-paper p-6 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_24px_48px_-24px_rgb(0_0_0/0.22)] sm:p-9">
          <ContactForm />
        </div>
      </div>
      <div className="grid divide-line border-t border-line text-center max-md:divide-y md:grid-cols-3 md:divide-x">
        <div className="px-6 py-10">
          <h2 className="text-base font-normal text-muted">Write</h2>
          <a href={`mailto:${email}`} className={link}>
            {email}
          </a>
        </div>
        <div className="px-6 py-10">
          <h2 className="text-base font-normal text-muted">Call</h2>
          <a href={`tel:${phone.replaceAll(" ", "")}`} className={link}>
            {phone}
          </a>
        </div>
        <div className="px-6 py-10">
          <h2 className="text-base font-normal text-muted">Visit</h2>
          <address className="py-2 text-xl font-semibold not-italic tracking-[-0.03em]">{address.join(", ")}</address>
        </div>
      </div>
    </>
  );
}
