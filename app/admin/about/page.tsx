"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { fetchData, updateData } from "@/lib/data-client";
import type { AboutData } from "@/types";

export default function AboutAdminPage() {
  const [data, setData] = useState<AboutData | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { fetchData<AboutData>("about").then(setData); }, []);
  const save = async () => {
    if (!data) return; setSaving(true);
    try { await updateData("about", data); toast.success("Saved"); } catch { toast.error("Failed"); }
    setSaving(false);
  };
  if (!data) return <div className="animate-pulse h-64 bg-muted rounded-lg" />;
  return (
    <div className="space-y-6">
      <div className="flex justify-between"><h1 className="text-2xl font-bold">About Editor</h1><Button onClick={save} disabled={saving}><Save className="h-4 w-4 mr-2" />Save</Button></div>
      <Card><CardHeader><CardTitle>Page Info</CardTitle></CardHeader><CardContent className="space-y-4">
        <div><Label>Title</Label><Input value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="mt-1" /></div>
        <div><Label>Subtitle</Label><Input value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} className="mt-1" /></div>
      </CardContent></Card>
      {data.sections.map((s, i) => (
        <Card key={s.id}><CardHeader><CardTitle>Section {i + 1}</CardTitle></CardHeader><CardContent className="space-y-4">
          <div><Label>Title</Label><Input value={s.title} onChange={(e) => { const sections = [...data.sections]; sections[i] = { ...s, title: e.target.value }; setData({ ...data, sections }); }} className="mt-1" /></div>
          <RichTextEditor content={s.content} onChange={(html) => { const sections = [...data.sections]; sections[i] = { ...s, content: html }; setData({ ...data, sections }); }} />
        </CardContent></Card>
      ))}
    </div>
  );
}
