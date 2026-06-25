"use client";
import { CrudEditor, generateId } from "@/components/admin/CrudEditor";
import type { HomepageBanner } from "@/types";
export default function BannersAdminPage() {
  return (
    <CrudEditor<HomepageBanner> dataKey="banners" title="Homepage Banners"
      fields={[
        { key: "title", label: "Title", type: "text" },
        { key: "subtitle", label: "Subtitle", type: "text" },
        { key: "image", label: "Image", type: "image" },
        { key: "link", label: "Link", type: "text" },
        { key: "active", label: "Active", type: "boolean" },
        { key: "order", label: "Order", type: "number" },
      ]}
      defaultItem={() => ({ id: generateId(), title: "", subtitle: "", image: "/placeholders/rakhee-banner-1.svg", link: "", active: true, order: 0 })}
    />
  );
}
