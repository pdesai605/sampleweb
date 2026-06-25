"use client";
import { CrudEditor, generateId } from "@/components/admin/CrudEditor";
import type { Announcement } from "@/types";
export default function AnnouncementsAdminPage() {
  return (
    <CrudEditor<Announcement> dataKey="announcements" title="Announcements"
      fields={[
        { key: "title", label: "Title", type: "text" },
        { key: "message", label: "Message", type: "textarea" },
        { key: "link", label: "Link", type: "text" },
        { key: "active", label: "Active", type: "boolean" },
        { key: "order", label: "Order", type: "number" },
      ]}
      defaultItem={() => ({ id: generateId(), title: "", message: "", link: "", active: true, order: 0 })}
    />
  );
}
