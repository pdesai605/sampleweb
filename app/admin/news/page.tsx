"use client";

import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useAdminData } from "@/hooks/use-admin-data";
import { generateId, slugify, formatDate } from "@/lib/utils";
import type { NewsArticle } from "@/types";

const CATEGORIES = ["Press", "News", "Updates", "Events", "Policy"];

export default function NewsPage() {
  const { data, loading, saving, save, setData } = useAdminData<NewsArticle[]>("news");
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (loading || !data) return <div>Loading...</div>;

  const openNew = () => {
    setEditing({
      id: generateId(),
      title: "",
      slug: "",
      date: new Date().toISOString().split("T")[0],
      category: "News",
      tags: [],
      thumbnail: "/placeholders/news-1.svg",
      banner: "/placeholders/news-banner-1.svg",
      excerpt: "",
      content: "",
      gallery: [],
      author: "Editorial Team",
      seoTitle: "",
      seoDescription: "",
      metaImage: "/placeholders/news-1.svg",
      published: false,
      featured: false,
    });
    setDialogOpen(true);
  };

  const openEdit = (item: NewsArticle) => {
    setEditing({ ...item });
    setDialogOpen(true);
  };

  const saveItem = () => {
    if (!editing) return;
    const item = { ...editing, slug: editing.slug || slugify(editing.title) };
    const exists = data.find((n) => n.id === item.id);
    const updated = exists ? data.map((n) => (n.id === item.id ? item : n)) : [...data, item];
    setData(updated);
    setDialogOpen(false);
    setEditing(null);
  };

  const columns: Column<NewsArticle>[] = [
    { key: "title", header: "Title", sortable: true },
    { key: "category", header: "Category" },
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
      key: "featured",
      header: "Featured",
      render: (item) => item.featured ? <Badge>Featured</Badge> : null,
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
          <h1 className="text-2xl font-bold">News</h1>
          <p className="text-muted-foreground">Manage news articles with draft/publish and SEO</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={openNew} variant="outline"><Plus className="h-4 w-4 mr-2" />New Article</Button>
          <Button onClick={() => save(data)} disabled={saving}>Save All</Button>
        </div>
      </div>

      <DataTable data={data} columns={columns} searchKeys={["title", "category", "author"]} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing?.title || "New Article"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <Tabs defaultValue="content">
              <TabsList>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="media">Media</TabsTrigger>
                <TabsTrigger value="seo">SEO</TabsTrigger>
              </TabsList>
              <TabsContent value="content" className="grid gap-4 mt-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={editing.category} onValueChange={(v) => setEditing({ ...editing, category: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Author</Label>
                    <Input value={editing.author} onChange={(e) => setEditing({ ...editing, author: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Excerpt</Label>
                  <Textarea value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Content</Label>
                  <RichTextEditor content={editing.content} onChange={(html) => setEditing({ ...editing, content: html })} />
                </div>
                <div className="space-y-2">
                  <Label>Tags (comma separated)</Label>
                  <Input
                    value={editing.tags.join(", ")}
                    onChange={(e) => setEditing({ ...editing, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                  />
                </div>
                <div className="flex gap-6">
                  <div className="flex items-center gap-3">
                    <Switch checked={editing.published} onCheckedChange={(c) => setEditing({ ...editing, published: c })} />
                    <Label>Published</Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch checked={editing.featured} onCheckedChange={(c) => setEditing({ ...editing, featured: c })} />
                    <Label>Featured</Label>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="media" className="grid gap-4 mt-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Thumbnail</Label>
                  <MediaUploader value={editing.thumbnail} onChange={(url) => setEditing({ ...editing, thumbnail: url })} folder="news" />
                </div>
                <div className="space-y-2">
                  <Label>Banner</Label>
                  <MediaUploader value={editing.banner} onChange={(url) => setEditing({ ...editing, banner: url })} folder="news" />
                </div>
              </TabsContent>
              <TabsContent value="seo" className="grid gap-4 mt-4">
                <div className="space-y-2">
                  <Label>SEO Title</Label>
                  <Input value={editing.seoTitle} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>SEO Description</Label>
                  <Textarea value={editing.seoDescription} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Meta Image</Label>
                  <MediaUploader value={editing.metaImage} onChange={(url) => setEditing({ ...editing, metaImage: url })} folder="news" />
                </div>
              </TabsContent>
            </Tabs>
          )}
          <Button onClick={saveItem} className="mt-4">Save Article</Button>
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
