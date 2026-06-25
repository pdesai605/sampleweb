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
import type { VisionData } from "@/types";

export default function VisionAdminPage() {
  const [data, setData] = useState<VisionData | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { fetchData<VisionData>("vision").then(setData); }, []);
  const save = async () => {
    if (!data) return; setSaving(true);
    try { await updateData("vision", data); toast.success("Vision saved"); } catch { toast.error("Failed"); }
    setSaving(false);
  };
  if (!data) return <div className="animate-pulse h-64 bg-muted rounded-lg" />;
  return (
    <div className="space-y-6">
      <div className="flex justify-between"><h1 className="text-2xl font-bold">Vision for Ghatkopar</h1><Button onClick={save} disabled={saving}><Save className="h-4 w-4 mr-2" />Save</Button></div>
      <Card><CardContent className="space-y-4 pt-6">
        <div><Label>Title</Label><Input value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} className="mt-1" /></div>
        <div><Label>Subtitle</Label><Input value={data.subtitle} onChange={(e) => setData({ ...data, subtitle: e.target.value })} className="mt-1" /></div>
      </CardContent></Card>
      {data.cards.map((card, i) => (
        <Card key={card.id}><CardHeader className="flex flex-row justify-between"><CardTitle>{card.title || "New Card"}</CardTitle>
          <Button variant="ghost" size="icon" onClick={() => setData({ ...data, cards: data.cards.filter((c) => c.id !== card.id) })}><Trash2 className="h-4 w-4 text-red-500" /></Button></CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div><Label>Title</Label><Input value={card.title} onChange={(e) => { const cards = [...data.cards]; cards[i] = { ...card, title: e.target.value }; setData({ ...data, cards }); }} className="mt-1" /></div>
            <div><Label>Icon Key</Label><Input value={card.icon} onChange={(e) => { const cards = [...data.cards]; cards[i] = { ...card, icon: e.target.value }; setData({ ...data, cards }); }} className="mt-1" /></div>
            <div className="md:col-span-2"><Label>Description</Label><Textarea value={card.description} onChange={(e) => { const cards = [...data.cards]; cards[i] = { ...card, description: e.target.value }; setData({ ...data, cards }); }} className="mt-1" /></div>
          </CardContent></Card>
      ))}
      <Button variant="outline" onClick={() => setData({ ...data, cards: [...data.cards, { id: generateId(), title: "", description: "", icon: "star", order: data.cards.length }] })}><Plus className="h-4 w-4 mr-2" />Add Vision Card</Button>
    </div>
  );
}
