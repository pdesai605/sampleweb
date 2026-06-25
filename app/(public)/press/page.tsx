import { readData } from "@/lib/data-server";
import { NewsPageClient } from "@/components/public/NewsPageClient";
import type { NewsArticle } from "@/types";

export const metadata = {
  title: "Press Releases | Official Website",
  description: "Latest press releases and media statements.",
};

export default async function PressPage() {
  const news = await readData<NewsArticle[]>("news");
  const press = news
    .filter((n) => n.published && n.category === "Press")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return <NewsPageClient articles={press} />;
}
