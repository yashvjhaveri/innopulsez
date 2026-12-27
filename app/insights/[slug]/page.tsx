import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ArticleView } from "@/components/views/InsightsView";
import { articles, findArticle } from "@/lib/articles";
import { articleData, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = findArticle((await params).slug);
  if (!article) return {};
  return pageMeta({
    title: article.title,
    description: article.summary,
    path: `/insights/${article.slug}`,
    image: article.service,
    article: true,
  });
}

export default async function Page({ params }: Props) {
  const article = findArticle((await params).slug);
  if (!article) notFound();
  return (
    <main id="main">
      <ArticleView article={article} />
      <JsonLd data={articleData(article)} />
    </main>
  );
}
