import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTop } from "@/components/page-top";
import { articles, formatDate } from "@/content/journal";

type Props = PageProps<"/journal/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return { title: article?.title, description: article?.summary };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <PageTop title={article.title} intro={article.summary}>
        <time dateTime={article.date} className="mt-6 block text-[15px] text-muted">
          {formatDate(article.date)}
        </time>
      </PageTop>
      <article className="prose px-5 py-16 md:py-24">
        {article.body.map((block) =>
          typeof block === "string" ? <p key={block}>{block}</p> : <h2 key={block.heading}>{block.heading}</h2>
        )}
      </article>
      <Link
        href="/journal"
        className="block border-t border-line bg-accent px-6 py-12 text-center text-xl font-semibold tracking-[-0.03em] -outline-offset-2 transition-colors hover:bg-ink hover:text-white"
      >
        All articles
      </Link>
    </>
  );
}
