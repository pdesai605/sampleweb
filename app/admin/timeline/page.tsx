"use client";
import { CrudEditor, generateId } from "@/components/admin/CrudEditor";
import type { TimelineItem } from "@/types";
export default function TimelineAdminPage() {
  return (
    <CrudEditor<TimelineItem> dataKey="timeline" title="Timeline Manager"
      fields={[
        { key: "year", label: "Year", type: "text" },
        { key: "title", label: "Title", type: "text" },
        { key: "shortDescription", label: "Short Description", type: "textarea" },
        { key: "description", label: "Full Description", type: "richtext" },
        { key: "image", label: "Image", type: "image" },
        { key: "order", label: "Order", type: "number" },
      ]}
      defaultItem={() => ({ id: generateId(), year: "", title: "", description: "", shortDescription: "", image: "/placeholders/timeline-1.svg", gallery: [], order: 0 })}
    />
  );
}
