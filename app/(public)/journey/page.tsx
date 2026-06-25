import Image from "next/image";
import { Breadcrumb } from "@/components/public/Breadcrumb";
import { readData } from "@/lib/data-server";
import type { JourneyData } from "@/types";
import { Star, Users, Vote, Building, Flag, Landmark } from "lucide-react";

const milestoneIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  vote: Vote,
  building: Building,
  flag: Flag,
  landmark: Landmark,
  star: Star,
};

export const metadata = {
  title: "Journey | Official Website",
  description: "The journey from grassroots to national leadership.",
};

export default async function JourneyPage() {
  const journey = await readData<JourneyData>("journey");

  return (
    <div className="pt-24">
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{journey.title}</h1>
          <p className="text-white/70 text-lg">{journey.subtitle}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Journey" }]} />
      </div>

      <div className="container mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
            <Image src={journey.image} alt={journey.title} fill className="object-cover" />
          </div>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">{journey.content}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {journey.milestones.map((milestone, i) => {
            const IconComponent = milestoneIcons[milestone.icon] || Star;
            return (
              <div
                key={milestone.id}
                className="text-center p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <IconComponent className="h-8 w-8 text-primary" />
                </div>
                <span className="text-sm text-primary font-bold">Step {i + 1}</span>
                <h3 className="font-semibold mt-2 mb-2">{milestone.title}</h3>
                <p className="text-sm text-muted-foreground">{milestone.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
