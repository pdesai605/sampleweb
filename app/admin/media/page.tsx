"use client";

import { useMemo, useState } from "react";
import { Trash2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useAdminData } from "@/hooks/use-admin-data";
import type { MediaFile } from "@/types";

export default function MediaPage() {
  const { data, loading, saving, save, setData } = useAdminData<MediaFile[]>("media");
  const [search, setSearch] = useState("");
  const [folder, setFolder] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const folders = useMemo(() => {
    if (!data) return [];
    return [...new Set(data.map((m) => m.folder))];
  }, [data]);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.filter((m) => {
      const matchSearch = !search || m.name.toLowerCase().includes(search.toLowerCase());
      const matchFolder = folder === "all" || m.folder === folder;
      return matchSearch && matchFolder;
    });
  }, [data, search, folder]);

  if (loading || !data) return <div>Loading...</div>;

  const handleUpload = (url: string) => {
    // MediaUploader already saves to media.json; reload data
    setData([...data, {
      id: `temp-${Date.now()}`,
      name: "uploaded",
      url,
      type: "image" as const,
      folder: folder === "all" ? "uploads" : folder,
      tags: [],
      size: 0,
      createdAt: new Date().toISOString().split("T")[0],
    }]);
  };

  const removeFile = (id: string) => {
    setData(data.filter((m) => m.id !== id));
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Media Library</h1>
          <p className="text-muted-foreground">{data.length} files across {folders.length} folders</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <div className="flex flex-wrap gap-4 items-end">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search files..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <div className="space-y-2">
          <Label>Folder</Label>
          <Select value={folder} onValueChange={setFolder}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Folders</SelectItem>
              {folders.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-lg border p-4">
        <Label className="mb-2 block">Upload New File</Label>
        <MediaUploader onChange={handleUpload} folder={folder === "all" ? "uploads" : folder} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((file) => (
          <div key={file.id} className="group relative rounded-lg border overflow-hidden">
            {file.type === "image" || file.url.match(/\.(svg|png|jpg|jpeg|gif|webp)/i) || file.url.startsWith("data:image") ? (
              <img src={file.url} alt={file.name} className="h-40 w-full object-cover" />
            ) : (
              <div className="h-40 flex items-center justify-center bg-muted text-sm text-muted-foreground">{file.type}</div>
            )}
            <div className="p-3">
              <p className="text-sm font-medium truncate">{file.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">{file.folder}</Badge>
                <span className="text-xs text-muted-foreground">{file.createdAt}</span>
              </div>
            </div>
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => setDeleteId(file.id)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-12">No media files found</p>
      )}

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={() => deleteId && removeFile(deleteId)}
      />
    </div>
  );
}
