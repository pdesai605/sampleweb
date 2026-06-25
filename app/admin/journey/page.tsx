"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchData, updateData } from "@/lib/data-client";
import type { JourneyData } from "@/types";

export default function JourneyAdminPage() {
  const [data, setData] = useState<JourneyData | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { fetchData<JourneyData>("journey").then(setData); }, []);
  const save = async () => {
    if (!data) return; setSaving(true);
    try { await updateData("journey", data); toast.success("Saved"); } catch { toast.error("Failed"); }
    setSaving(false);
  };
  if (!data) return <div className="animate-pulse h-64 bg-muted rounded-lg" />;
  return (
    <div className="space-y-6">
      <div className="flex justify-between"><h1 className="text-2xl font-bold">Journey Editor</h1><Button onClick={save} disabled={saving}><Save className="h-4 w-4 mr-2" />Save</Button></div>
      <Card><CardContent className="space-y-4 pt-6">
        <div><Label>Title</Label><Input value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="mt-1" /></div>
        <div><Label>Subtitle</Label><Input value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} className="mt-1" /></div>
        <div><Label>Content</Label><Textarea value={data.content} onChange={(e) => setData({ ...data, content: e.target.value })} className="mt-1" rows={5} /></div>
      </CardContent></Card>
    </div>
  );
}
