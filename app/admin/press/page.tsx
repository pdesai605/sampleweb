"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useAdminData } from "@/hooks/use-admin-data";
import { formatDate } from "@/lib/utils";
import type { NewsArticle } from "@/types";

export default function PressPage() {
  const { data, loading, saving, save, setData } = useAdminData<NewsArticle[]>("news");
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (loading || !data) return <div>Loading...</div>;

  const pressArticles = data.filter((n) => n.category === "Press");

  const openEdit = (item: NewsArticle) => {
    setEditing({ ...item });
    setDialogOpen(true);
  };

  const saveItem = () => {
    if (!editing) return;
    const updated = data.map((n) => (n.id === editing.id ? editing : n));
    setData(updated);
    setDialogOpen(false);
    setEditing(null);
  };

  const columns: Column<NewsArticle>[] = [
    { key: "title", header: "Title", sortable: true },
    { key: "date", header: "Date", sortable: true, render: (item) => formatDate(item.date) },
    {
      key: "published",
      header: "Status",
      render: (item) => (
        <Badge variant={item.published ? "default" : "secondary"}>
          {item.published ? "Published" : "Draft"}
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
          <h1 className="text-2xl font-bold">Press Releases</h1>
          <p className="text-muted-foreground">Manage press category articles ({pressArticles.length} items)</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save All</Button>
      </div>

      <DataTable data={pressArticles} columns={columns} searchKeys={["title", "author"]} emptyMessage="No press articles found" />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing?.title}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Excerpt</Label>
                <Textarea value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Content</Label>
                <RichTextEditor content={editing.content} onChange={(html) => setEditing({ ...editing, content: html })} />
              </div>
              <MediaUploader value={editing.thumbnail} onChange={(url) => setEditing({ ...editing, thumbnail: url })} folder="press" />
              <div className="flex items-center gap-3">
                <Switch checked={editing.published} onCheckedChange={(c) => setEditing({ ...editing, published: c })} />
                <Label>Published</Label>
              </div>
              <Button onClick={saveItem}>Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            setData(data.filter((n) => n.id !== deleteId));
            setDeleteId(null);
          }
        }}
      />
    </div>
  );
}
