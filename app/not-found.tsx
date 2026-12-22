import { ButtonLink } from "@/components/button-link";
import { PageTop } from "@/components/page-top";

export default function NotFound() {
  return (
    <PageTop title="Lost in the clouds" intro="This page doesn’t exist. It may have moved, or the link has a typo.">
      <div className="mt-8">
        <ButtonLink href="/" look="sky">
          Go to the home page
        </ButtonLink>
      </div>
    </PageTop>
  );
}
