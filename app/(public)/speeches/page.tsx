import { Breadcrumb } from "@/components/public/Breadcrumb";
import { SpeechCard } from "@/components/public/SpeechCard";
import { readData } from "@/lib/data-server";
import type { SpeechItem } from "@/types";

export const metadata = {
  title: "Speeches | Smt. Rakhee Jadhav",
  description: "Welcome addresses, vision speeches and public messages from Smt. Rakhee Jadhav, Corporator Ward No. 131.",
};

export default async function SpeechesPage() {
  const speeches = await readData<SpeechItem[]>("speeches");

  return (
    <div className="pt-24">
      <div className="bg-secondary text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <p className="text-primary uppercase tracking-[0.25em] text-sm mb-4 font-medium">Addresses & Messages</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Speeches</h1>
          <p className="text-white/70 text-lg leading-relaxed">
            Words of vision, service and commitment to the people of Ghatkopar
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Speeches" }]} />
      </div>

      <div className="container mx-auto px-4 pb-24 max-w-4xl space-y-6">
        {speeches.map((speech) => (
          <SpeechCard key={speech.id} speech={speech} />
        ))}
      </div>
    </div>
  );
}
