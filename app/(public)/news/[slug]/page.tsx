import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/public/Breadcrumb";
import { ShareButtons } from "@/components/public/ShareButtons";
import { NewsCard } from "@/components/public/NewsCard";
import { readData } from "@/lib/data-server";
import { formatDate } from "@/lib/utils";
import type { NewsArticle } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const news = await readData<NewsArticle[]>("news");
  const article = news.find((n) => n.slug === slug);
  if (!article) return { title: "Not Found" };
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    openGraph: { images: [article.metaImage || article.banner] },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const news = await readData<NewsArticle[]>("news");
  const article = news.find((n) => n.slug === slug && n.published);
  if (!article) notFound();

  const related = news
    .filter((n) => n.published && n.id !== article.id && n.category === article.category)
    .slice(0, 3);

  return (
    <div className="pt-24">
      <div className="relative h-[40vh] min-h-[300px]">
        <Image src={article.banner} alt={article.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-secondary/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <span className="bg-primary px-3 py-1 rounded-full text-sm mb-4">{article.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold max-w-3xl">{article.title}</h1>
          <p className="mt-4 text-white/70">{formatDate(article.date)} · {article.author}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "News", href: "/news" }, { label: article.title }]} />
      </div>

      <article className="container mx-auto px-4 pb-12 max-w-4xl">
        <div className="prose-content" dangerouslySetInnerHTML={{ __html: article.content }} />

        {article.gallery.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
            {article.gallery.map((img, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden">
                <Image src={img} alt={`Gallery ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-border">
          <ShareButtons url={`/news/${article.slug}`} title={article.title} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-8">Related News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <NewsCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
