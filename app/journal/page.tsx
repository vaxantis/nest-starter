import type { Metadata } from "next";
import Link from "next/link";
import { Invite } from "@/components/invite";
import { PageTop } from "@/components/page-top";
import { articles, formatDate } from "@/content/journal";
import { site } from "@/site";

export const metadata: Metadata = { title: "Journal", description: site.journal.intro };

export default function JournalPage() {
  return (
    <>
      <PageTop title={site.journal.title} intro={site.journal.intro} />
      <ul className="divide-y divide-line">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/journal/${article.slug}`}
              className="block px-6 py-14 text-center -outline-offset-2 transition-colors hover:bg-accent md:py-20"
            >
              <h2 className="title-lg">{article.title}</h2>
              <p className="mt-4 text-balance text-lg">{article.summary}</p>
              <time dateTime={article.date} className="mt-3 block text-[15px] text-ink/70">
                {formatDate(article.date)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
      <Invite />
    </>
  );
}
