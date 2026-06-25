"use client";

import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useAdminData } from "@/hooks/use-admin-data";
import { generateId, slugify } from "@/lib/utils";
import type { VideoItem } from "@/types";

export default function VideosPage() {
  const { data, loading, saving, save, setData } = useAdminData<VideoItem[]>("videos");
  const [editing, setEditing] = useState<VideoItem | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (loading || !data) return <div>Loading...</div>;

  const openNew = () => {
    setEditing({
      id: generateId(),
      title: "",
      slug: "",
      category: "General",
      youtubeId: "",
      thumbnail: "/placeholders/video-1.svg",
      duration: "0:00",
      description: "",
      featured: false,
      date: new Date().toISOString().split("T")[0],
      order: data.length,
    });
    setDialogOpen(true);
  };

  const openEdit = (item: VideoItem) => {
    setEditing({ ...item });
    setDialogOpen(true);
  };

  const saveItem = () => {
    if (!editing) return;
    const item = { ...editing, slug: editing.slug || slugify(editing.title) };
    const exists = data.find((v) => v.id === item.id);
    const updated = exists ? data.map((v) => (v.id === item.id ? item : v)) : [...data, item];
    setData(updated);
    setDialogOpen(false);
    setEditing(null);
  };

  const columns: Column<VideoItem>[] = [
    { key: "title", header: "Title", sortable: true },
    { key: "category", header: "Category" },
    { key: "duration", header: "Duration" },
    {
      key: "featured",
      header: "Featured",
      render: (item) => <Badge variant={item.featured ? "default" : "secondary"}>{item.featured ? "Yes" : "No"}</Badge>,
    },
    {
      key: "actions",
      header: "Actions",
      render: (item) => (
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" onClick={() => openEdit(item)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDeleteId(item.id)}>
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Videos</h1>
          <p className="text-muted-foreground">Manage video content</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={openNew} variant="outline"><Plus className="h-4 w-4 mr-2" />Add Video</Button>
          <Button onClick={() => save(data)} disabled={saving}>Save All</Button>
        </div>
      </div>

      <DataTable data={data} columns={columns} searchKeys={["title", "category"]} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing?.title || "New Video"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>YouTube ID</Label>
                  <Input value={editing.youtubeId} onChange={(e) => setEditing({ ...editing, youtubeId: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input value={editing.duration} onChange={(e) => setEditing({ ...editing, duration: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <MediaUploader value={editing.thumbnail} onChange={(url) => setEditing({ ...editing, thumbnail: url })} folder="videos" />
              <div className="flex items-center gap-3">
                <Switch checked={editing.featured} onCheckedChange={(c) => setEditing({ ...editing, featured: c })} />
                <Label>Featured</Label>
              </div>
              <Button onClick={saveItem}>Save Video</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            setData(data.filter((v) => v.id !== deleteId));
            setDeleteId(null);
          }
        }}
      />
    </div>
  );
}
