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
import { generateId, slugify, formatDate } from "@/lib/utils";
import type { EventItem } from "@/types";

export default function EventsPage() {
  const { data, loading, saving, save, setData } = useAdminData<EventItem[]>("events");
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (loading || !data) return <div>Loading...</div>;

  const openNew = () => {
    setEditing({
      id: generateId(),
      title: "",
      slug: "",
      date: new Date().toISOString().split("T")[0],
      location: "",
      thumbnail: "/placeholders/event-1.svg",
      description: "",
      featured: false,
    });
    setDialogOpen(true);
  };

  const openEdit = (item: EventItem) => {
    setEditing({ ...item });
    setDialogOpen(true);
  };

  const saveItem = () => {
    if (!editing) return;
    const item = { ...editing, slug: editing.slug || slugify(editing.title) };
    const exists = data.find((e) => e.id === item.id);
    const updated = exists ? data.map((e) => (e.id === item.id ? item : e)) : [...data, item];
    setData(updated);
    setDialogOpen(false);
    setEditing(null);
  };

  const columns: Column<EventItem>[] = [
    { key: "title", header: "Title", sortable: true },
    { key: "date", header: "Date", sortable: true, render: (item) => formatDate(item.date) },
    { key: "location", header: "Location" },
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
          <h1 className="text-2xl font-bold">Events</h1>
          <p className="text-muted-foreground">Manage events and schedules</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={openNew} variant="outline"><Plus className="h-4 w-4 mr-2" />Add Event</Button>
          <Button onClick={() => save(data)} disabled={saving}>Save All</Button>
        </div>
      </div>

      <DataTable data={data} columns={columns} searchKeys={["title", "location"]} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing?.title || "New Event"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              </div>
              <MediaUploader value={editing.thumbnail} onChange={(url) => setEditing({ ...editing, thumbnail: url })} folder="events" />
              <div className="flex items-center gap-3">
                <Switch checked={editing.featured} onCheckedChange={(c) => setEditing({ ...editing, featured: c })} />
                <Label>Featured</Label>
              </div>
              <Button onClick={saveItem}>Save Event</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            setData(data.filter((e) => e.id !== deleteId));
            setDeleteId(null);
          }
        }}
      />
    </div>
  );
}
