"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Save, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { fetchData, updateData } from "@/lib/data-client";
import { generateId } from "@/lib/utils";
import type { SportsComplexData } from "@/types";

export default function SportsComplexAdminPage() {
  const [data, setData] = useState<SportsComplexData | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { fetchData<SportsComplexData>("sports-complex").then(setData); }, []);
  const save = async () => {
    if (!data) return; setSaving(true);
    try { await updateData("sports-complex", data); toast.success("Sports complex saved"); } catch { toast.error("Failed"); }
    setSaving(false);
  };
  if (!data) return <div className="animate-pulse h-64 bg-muted rounded-lg" />;
  return (
    <div className="space-y-6">
      <div className="flex justify-between"><h1 className="text-2xl font-bold">Odeon Sports Complex</h1><Button onClick={save} disabled={saving}><Save className="h-4 w-4 mr-2" />Save</Button></div>
      <Card><CardContent className="space-y-4 pt-6">
        <div><Label>Title</Label><Input value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="mt-1" /></div>
        <div><Label>Subtitle</Label><Input value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} className="mt-1" /></div>
        <div><Label>Content</Label><Textarea value={data.content} onChange={(e) => setData({ ...data, content: e.target.value })} className="mt-1" rows={4} /></div>
        <div><Label>Main Image</Label><MediaUploader value={data.image} onChange={(url) => setData({ ...data, image: url })} folder="sports" /></div>
      </CardContent></Card>
      {data.highlights.map((h, i) => (
        <Card key={h.id}><CardHeader className="flex flex-row justify-between"><CardTitle>{h.title}</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => setData({ ...data, highlights: data.highlights.filter((x) => x.id !== h.id) })}><Trash2 className="h-4 w-4 text-red-500" /></Button></CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div><Label>Title</Label><Input value={h.title} onChange={(e) => { const highlights = [...data.highlights]; highlights[i] = { ...h, title: e.target.value }; setData({ ...data, highlights }); }} className="mt-1" /></div>
            <div className="md:col-span-2"><Label>Description</Label><Textarea value={h.description} onChange={(e) => { const highlights = [...data.highlights]; highlights[i] = { ...h, description: e.target.value }; setData({ ...data, highlights }); }} className="mt-1" /></div>
          </CardContent></Card>
      ))}
      <Button variant="outline" onClick={() => setData({ ...data, highlights: [...data.highlights, { id: generateId(), title: "", description: "" }] })}><Plus className="h-4 w-4 mr-2" />Add Highlight</Button>
    </div>
  );
}
