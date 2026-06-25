"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Save, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fetchData, updateData } from "@/lib/data-client";
import { generateId } from "@/lib/utils";
import type { CovidData } from "@/types";

export default function CovidAdminPage() {
  const [data, setData] = useState<CovidData | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { fetchData<CovidData>("covid").then(setData); }, []);
  const save = async () => {
    if (!data) return; setSaving(true);
    try { await updateData("covid", data); toast.success("COVID section saved"); } catch { toast.error("Failed"); }
    setSaving(false);
  };
  if (!data) return <div className="animate-pulse h-64 bg-muted rounded-lg" />;
  return (
    <div className="space-y-6">
      <div className="flex justify-between"><h1 className="text-2xl font-bold">COVID Activities</h1><Button onClick={save} disabled={saving}><Save className="h-4 w-4 mr-2" />Save</Button></div>
      <Card><CardContent className="space-y-4 pt-6">
        <div><Label>Title</Label><Input value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="mt-1" /></div>
        <div><Label>Subtitle</Label><Input value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} className="mt-1" /></div>
        <div><Label>Content</Label><Textarea value={data.content} onChange={(e) => setData({ ...data, content: e.target.value })} className="mt-1" rows={4} /></div>
      </CardContent></Card>
      {data.activities.map((act, i) => (
        <Card key={act.id}><CardHeader className="flex flex-row justify-between"><CardTitle>{act.title}</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => setData({ ...data, activities: data.activities.filter((a) => a.id !== act.id) })}><Trash2 className="h-4 w-4 text-red-500" /></Button></CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div><Label>Title</Label><Input value={act.title} onChange={(e) => { const activities = [...data.activities]; activities[i] = { ...act, title: e.target.value }; setData({ ...data, activities }); }} className="mt-1" /></div>
            <div><Label>Icon</Label><Input value={act.icon} onChange={(e) => { const activities = [...data.activities]; activities[i] = { ...act, icon: e.target.value }; setData({ ...data, activities }); }} className="mt-1" /></div>
            <div className="md:col-span-2"><Label>Description</Label><Textarea value={act.description} onChange={(e) => { const activities = [...data.activities]; activities[i] = { ...act, description: e.target.value }; setData({ ...data, activities }); }} className="mt-1" /></div>
          </CardContent></Card>
      ))}
      <Button variant="outline" onClick={() => setData({ ...data, activities: [...data.activities, { id: generateId(), title: "", description: "", icon: "heart", order: data.activities.length }] })}><Plus className="h-4 w-4 mr-2" />Add Activity</Button>
    </div>
  );
}
