"use client";
import { CrudEditor, generateId } from "@/components/admin/CrudEditor";
import type { DevelopmentWork } from "@/types";
export default function DevelopmentWorksAdminPage() {
  return (
    <CrudEditor<DevelopmentWork> dataKey="development-works" title="Development Works"
      fields={[
        { key: "title", label: "Title", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "icon", label: "Icon Key", type: "text" },
        { key: "image", label: "Image", type: "image" },
        { key: "featured", label: "Featured", type: "boolean" },
        { key: "order", label: "Order", type: "number" },
      ]}
      defaultItem={() => ({ id: generateId(), title: "", description: "", icon: "road", image: "/placeholders/rakhee-dev-road.svg", order: 0, featured: false })}
    />
  );
}
