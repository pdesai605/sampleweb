import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import { readData } from "@/lib/data-server";
import type { Settings, SEOData } from "@/types";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await readData<Record<string, SEOData>>("seo");
  const settings = await readData<Settings>("settings");
  const home = seo.home;

  return {
    title: home?.title ?? settings.siteName,
    description: home?.description,
    keywords: home?.keywords,
    openGraph: {
      title: home?.ogTitle,
      description: home?.ogDescription,
      images: home?.ogImage ? [home.ogImage] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: home?.twitterTitle,
      description: home?.twitterDescription,
      images: home?.twitterImage ? [home.twitterImage] : [],
    },
    robots: home?.robots,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="min-h-full flex flex-col antialiased font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
