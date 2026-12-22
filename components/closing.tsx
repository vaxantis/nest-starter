import { site } from "@/site";
import { ButtonLink } from "./button-link";
import { Sky } from "./sky";

/** The last thing people see on a page: an invitation to get in touch. */
export function Closing() {
  return (
    <div className="wrap section">
      <Sky className="rounded-t-panel">
        <div className="px-6 pb-8 pt-16 md:pt-24">
          <h2 className="title-lg">{site.closing.title}</h2>
          <p className="mt-4 text-lg md:text-xl">{site.closing.text}</p>
          <div className="mt-8">
            <ButtonLink href="/contact" look="sky">
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </Sky>
    </div>
  );
}
