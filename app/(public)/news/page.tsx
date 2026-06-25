import { readData } from "@/lib/data-server";
import { NewsPageClient } from "@/components/public/NewsPageClient";
import type { NewsArticle } from "@/types";

export const metadata = {
  title: "News | Official Website",
  description: "Latest news, updates and announcements.",
};

export default async function NewsPage() {
  const news = await readData<NewsArticle[]>("news");
  const published = news.filter((n) => n.published).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return <NewsPageClient articles={published} />;
}
