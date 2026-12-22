import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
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
      <PageTop title={article.title} intro={article.summary} />
      <article className="wrap mt-10">
        <time dateTime={article.date} className="block text-center text-subtle">
          {formatDate(article.date)}
        </time>
        <div className="prose mt-10">
          {article.body.map((block) =>
            typeof block === "string" ? <p key={block}>{block}</p> : <h2 key={block.heading}>{block.heading}</h2>
          )}
        </div>
      </article>
      <div className="wrap mt-14 text-center">
        <ButtonLink href="/journal" look="secondary">
          All articles
        </ButtonLink>
      </div>
    </>
  );
}
