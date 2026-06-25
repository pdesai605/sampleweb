import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/public/Breadcrumb";
import { ShareButtons } from "@/components/public/ShareButtons";
import { readData } from "@/lib/data-server";
import { formatDate } from "@/lib/utils";
import type { SpeechItem } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const speeches = await readData<SpeechItem[]>("speeches");
  const speech = speeches.find((s) => s.slug === slug);
  if (!speech) return { title: "Not Found" };
  return {
    title: `${speech.title} | Smt. Rakhee Jadhav`,
    description: speech.description,
  };
}

export default async function SpeechDetailPage({ params }: Props) {
  const { slug } = await params;
  const speeches = await readData<SpeechItem[]>("speeches");
  const speech = speeches.find((s) => s.slug === slug);
  if (!speech) notFound();

  return (
    <div className="pt-24">
      <div className="relative h-[45vh] min-h-[320px] bg-secondary">
        <Image src={speech.thumbnail} alt={speech.title} fill className="object-cover opacity-30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-primary uppercase tracking-[0.25em] text-sm mb-4 font-medium">Speech</p>
          <h1 className="text-3xl md:text-5xl font-bold max-w-4xl leading-tight">{speech.title}</h1>
          <p className="mt-4 text-white/70">{formatDate(speech.date)}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Speeches", href: "/speeches" }, { label: speech.title }]} />
      </div>

      <article className="container mx-auto px-4 pb-20 max-w-3xl">
        <p className="text-xl text-muted-foreground leading-relaxed mb-10 italic border-l-4 border-primary pl-6">
          {speech.description}
        </p>
        <div className="speech-content prose-content text-lg leading-[1.9] text-foreground/90" dangerouslySetInnerHTML={{ __html: speech.content }} />
        <div className="mt-14 pt-8 border-t border-border">
          <ShareButtons url={`/speeches/${speech.slug}`} title={speech.title} />
        </div>
      </article>
    </div>
  );
}
