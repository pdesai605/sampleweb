import { Breadcrumb } from "@/components/public/Breadcrumb";
import { Timeline } from "@/components/public/Timeline";
import { readData } from "@/lib/data-server";
import type { TimelineItem } from "@/types";

export const metadata = {
  title: "Timeline | Official Website",
  description: "Explore the complete timeline of key milestones and achievements.",
};

export default async function TimelinePage() {
  const timeline = await readData<TimelineItem[]>("timeline");
  const sorted = [...timeline].sort((a, b) => a.order - b.order);

  return (
    <div className="pt-24">
      <div className="bg-secondary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Timeline</h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A comprehensive journey through decades of public service and leadership
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Timeline" }]} />
      </div>

      <div className="container mx-auto px-4 pb-20">
        <Timeline items={sorted} />
      </div>
    </div>
  );
}
