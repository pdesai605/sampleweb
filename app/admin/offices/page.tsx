"use client";
import { CrudEditor, generateId } from "@/components/admin/CrudEditor";
import type { OfficeLocation } from "@/types";
export default function OfficesAdminPage() {
  return (
    <CrudEditor<OfficeLocation> dataKey="offices" title="Office Locations"
      fields={[
        { key: "name", label: "Name", type: "text" },
        { key: "address", label: "Address", type: "textarea" },
        { key: "phone", label: "Phone", type: "text" },
        { key: "email", label: "Email", type: "text" },
        { key: "hours", label: "Hours", type: "textarea" },
        { key: "mapEmbed", label: "Map Embed URL", type: "text" },
        { key: "order", label: "Order", type: "number" },
      ]}
      defaultItem={() => ({ id: generateId(), name: "", address: "", phone: "", email: "", hours: "", order: 0 })}
    />
  );
}
