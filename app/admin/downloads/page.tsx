"use client";
import { CrudEditor, generateId } from "@/components/admin/CrudEditor";
import type { DownloadItem } from "@/types";
export default function DownloadsAdminPage() {
  return (
    <CrudEditor<DownloadItem> dataKey="downloads" title="Downloads"
      fields={[
        { key: "title", label: "Title", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "fileUrl", label: "File URL", type: "text" },
        { key: "category", label: "Category", type: "text" },
        { key: "order", label: "Order", type: "number" },
      ]}
      defaultItem={() => ({ id: generateId(), title: "", description: "", fileUrl: "", category: "Documents", order: 0 })}
    />
  );
}
