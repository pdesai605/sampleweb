"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Save, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchData, updateData } from "@/lib/data-client";
import { generateId } from "@/lib/utils";
import type { GalleryAlbum, GalleryCategory } from "@/types";

interface GalleryData { categories: GalleryCategory[]; albums: GalleryAlbum[]; }

export default function GalleryAdminPage() {
  const [data, setData] = useState<GalleryData | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { fetchData<GalleryData>("gallery").then(setData); }, []);
  const save = async () => {
    if (!data) return; setSaving(true);
    try { await updateData("gallery", data); toast.success("Gallery saved"); } catch { toast.error("Failed"); }
    setSaving(false);
  };
  const addAlbum = () => {
    if (!data) return;
    setData({ ...data, albums: [...data.albums, { id: generateId(), title: "New Album", slug: "new-album", categoryId: data.categories[1]?.id || "", coverImage: "/placeholders/gallery-1.svg", images: [], featured: false, order: data.albums.length, date: new Date().toISOString().split("T")[0] }] });
  };
  if (!data) return <div className="animate-pulse h-64 bg-muted rounded-lg" />;
  return (
    <div className="space-y-6">
      <div className="flex justify-between"><h1 className="text-2xl font-bold">Gallery Manager</h1><div className="flex gap-2"><Button variant="outline" onClick={addAlbum}><Plus className="h-4 w-4 mr-2" />Add Album</Button><Button onClick={save} disabled={saving}><Save className="h-4 w-4 mr-2" />Save</Button></div></div>
      {data.albums.map((album, i) => (
        <Card key={album.id}><CardHeader className="flex flex-row justify-between"><CardTitle>{album.title}</CardTitle><Button variant="ghost" size="icon" onClick={() => setData({ ...data, albums: data.albums.filter((a) => a.id !== album.id) })}><Trash2 className="h-4 w-4 text-red-500" /></Button></CardHeader><CardContent className="grid md:grid-cols-2 gap-4">
          <div><Label>Title</Label><Input value={album.title} onChange={(e) => { const albums = [...data.albums]; albums[i] = { ...album, title: e.target.value }; setData({ ...data, albums }); }} className="mt-1" /></div>
          <div><Label>Cover Image</Label><Input value={album.coverImage} onChange={(e) => { const albums = [...data.albums]; albums[i] = { ...album, coverImage: e.target.value }; setData({ ...data, albums }); }} className="mt-1" /></div>
          <div className="flex items-center gap-2"><Switch checked={album.featured} onCheckedChange={(v) => { const albums = [...data.albums]; albums[i] = { ...album, featured: v }; setData({ ...data, albums }); }} /><Label>Featured</Label></div>
        </CardContent></Card>
      ))}
    </div>
  );
}
