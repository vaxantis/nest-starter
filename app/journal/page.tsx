import type { Metadata } from "next";
import Link from "next/link";
import { Closing } from "@/components/closing";
import { Mosaic } from "@/components/mosaic";
import { PageTop } from "@/components/page-top";
import { articles, formatDate } from "@/content/journal";
import { site } from "@/site";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <>
      <PageTop title={site.journal.title} intro={site.journal.intro} />
      <ul className="wrap mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
        {articles.map((article) => (
          <li key={article.slug} className="group relative text-center">
            <Mosaic seed={article.seed} tiles={12} className="grid-cols-4" />
            <h2 className="mt-6 text-balance text-2xl">
              <Link href={`/journal/${article.slug}`} className="card-link group-hover:text-brand">
                {article.title}
              </Link>
            </h2>
            <p className="mt-3 text-balance text-muted">{article.summary}</p>
            <time dateTime={article.date} className="mt-3 block text-sm text-subtle">
              {formatDate(article.date)}
            </time>
          </li>
        ))}
      </ul>
      <Closing />
    </>
  );
}
