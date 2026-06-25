"use client";
import { CrudEditor, generateId } from "@/components/admin/CrudEditor";
import type { PopupNotice } from "@/types";
export default function PopupsAdminPage() {
  return (
    <CrudEditor<PopupNotice> dataKey="popups" title="Popup Notices"
      fields={[
        { key: "title", label: "Title", type: "text" },
        { key: "content", label: "Content", type: "textarea" },
        { key: "active", label: "Active", type: "boolean" },
        { key: "startDate", label: "Start Date", type: "date" },
        { key: "endDate", label: "End Date", type: "date" },
      ]}
      defaultItem={() => ({ id: generateId(), title: "", content: "", active: false })}
    />
  );
}
