import { Breadcrumb } from "@/components/public/Breadcrumb";
import { ShareButtons } from "@/components/public/ShareButtons";
import { readData } from "@/lib/data-server";
import type { AboutData } from "@/types";
import Image from "next/image";

export async function generateMetadata() {
  const about = await readData<AboutData>("about");
  return {
    title: about.seo.title,
    description: about.seo.description,
  };
}

export default async function AboutPage() {
  const about = await readData<AboutData>("about");
  const sections = about.sections.sort((a, b) => a.order - b.order);

  return (
    <div className="pt-24">
      <div className="relative h-[40vh] min-h-[300px] bg-secondary">
        <Image src={about.banner} alt={about.title} fill className="object-cover opacity-40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{about.title}</h1>
          <p className="text-xl text-white/80">{about.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      </div>

      <div className="container mx-auto px-4 pb-20">
        {sections.map((section, i) => (
          <div
            key={section.id}
            className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 items-center mb-20`}
          >
            <div className="lg:w-1/2 relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
              <Image src={section.image} alt={section.title} fill className="object-cover" />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-secondary mb-4">{section.title}</h2>
              <div className="prose-content text-muted-foreground" dangerouslySetInnerHTML={{ __html: section.content }} />
            </div>
          </div>
        ))}

        <div className="flex justify-center mt-10">
          <ShareButtons url="/about" title={about.title} />
        </div>
      </div>
    </div>
  );
}
