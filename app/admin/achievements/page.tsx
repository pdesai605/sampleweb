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
import { generateId } from "@/lib/utils";
import type { Achievement } from "@/types";

export default function AchievementsPage() {
  const { data, loading, saving, save, setData } = useAdminData<Achievement[]>("achievements");
  const [editing, setEditing] = useState<Achievement | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (loading || !data) return <div>Loading...</div>;

  const openNew = () => {
    setEditing({
      id: generateId(),
      title: "",
      subtitle: "",
      description: "",
      image: "/placeholders/achievement-1.svg",
      order: data.length,
      featured: false,
    });
    setDialogOpen(true);
  };

  const openEdit = (item: Achievement) => {
    setEditing({ ...item });
    setDialogOpen(true);
  };

  const saveItem = () => {
    if (!editing) return;
    const exists = data.find((a) => a.id === editing.id);
    const updated = exists
      ? data.map((a) => (a.id === editing.id ? editing : a))
      : [...data, editing];
    setData(updated);
    setDialogOpen(false);
    setEditing(null);
  };

  const removeItem = (id: string) => {
    setData(data.filter((a) => a.id !== id));
    setDeleteId(null);
  };

  const columns: Column<Achievement>[] = [
    { key: "title", header: "Title", sortable: true },
    { key: "subtitle", header: "Subtitle" },
    {
      key: "featured",
      header: "Featured",
      render: (item) => (
        <Badge variant={item.featured ? "default" : "secondary"}>
          {item.featured ? "Yes" : "No"}
        </Badge>
      ),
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
          <h1 className="text-2xl font-bold">Achievements</h1>
          <p className="text-muted-foreground">Manage achievements and awards</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={openNew} variant="outline"><Plus className="h-4 w-4 mr-2" />Add</Button>
          <Button onClick={() => save(data)} disabled={saving}>Save All</Button>
        </div>
      </div>

      <DataTable data={data} columns={columns} searchKeys={["title", "subtitle"]} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing?.title || "New Achievement"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Subtitle</Label>
                  <Input value={editing.subtitle} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <MediaUploader value={editing.image} onChange={(url) => setEditing({ ...editing, image: url })} folder="achievements" />
              <div className="flex items-center gap-3">
                <Switch checked={editing.featured} onCheckedChange={(c) => setEditing({ ...editing, featured: c })} />
                <Label>Featured</Label>
              </div>
              <Button onClick={saveItem}>Save Item</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={() => deleteId && removeItem(deleteId)}
      />
    </div>
  );
}
