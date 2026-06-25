"use client";

import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import { Plus, Save, Trash2, Edit, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { fetchData, updateData } from "@/lib/data-client";
import { generateId } from "@/lib/utils";
import type { DataKey } from "@/types";

interface Field {
  key: string;
  label: string;
  type: "text" | "textarea" | "richtext" | "image" | "number" | "boolean" | "date";
}

interface CrudEditorProps<T extends { id: string }> {
  dataKey: DataKey;
  title: string;
  fields: Field[];
  defaultItem: () => T;
}

export function CrudEditor<T extends { id: string }>({ dataKey, title, fields, defaultItem }: CrudEditorProps<T>) {
  const [items, setItems] = useState<T[]>([]);
  const [editing, setEditing] = useState<T | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData<T[]>(dataKey).then(setItems);
  }, [dataKey]);

  const save = async () => {
    setSaving(true);
    try {
      await updateData(dataKey, items);
      toast.success(`${title} saved successfully`);
    } catch {
      toast.error("Failed to save");
    }
    setSaving(false);
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
    toast.success("Item removed (save to persist)");
  };

  const saveEdit = () => {
    if (!editing) return;
    const exists = items.find((i) => i.id === editing.id);
    if (exists) {
      setItems(items.map((i) => (i.id === editing.id ? editing : i)));
    } else {
      setItems([...items, editing]);
    }
    setEditing(null);
  };

  const updateField = (key: string, value: unknown) => {
    if (!editing) return;
    setEditing({ ...editing, [key]: value });
  };

  const getDisplayValue = (item: T, field: Field): string => {
    const val = (item as Record<string, unknown>)[field.key];
    if (typeof val === "boolean") return val ? "Yes" : "No";
    return String(val ?? "").slice(0, 80);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setEditing(defaultItem())}>
            <Plus className="h-4 w-4 mr-2" /> Add New
          </Button>
          <Button onClick={save} disabled={saving}>
            <Save className="h-4 w-4 mr-2" /> {saving ? "Saving..." : "Save All"}
          </Button>
        </div>
      </div>

      {editing && (
        <Card className="border-primary">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{items.find((i) => i.id === editing.id) ? "Edit" : "New"} Item</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => setEditing(null)}><X className="h-4 w-4" /></Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field) => (
              <div key={field.key}>
                <Label>{field.label}</Label>
                {field.type === "text" && (
                  <Input value={String((editing as Record<string, unknown>)[field.key] ?? "")} onChange={(e) => updateField(field.key, e.target.value)} className="mt-1" />
                )}
                {field.type === "number" && (
                  <Input type="number" value={Number((editing as Record<string, unknown>)[field.key] ?? 0)} onChange={(e) => updateField(field.key, parseInt(e.target.value))} className="mt-1" />
                )}
                {field.type === "date" && (
                  <Input type="date" value={String((editing as Record<string, unknown>)[field.key] ?? "")} onChange={(e) => updateField(field.key, e.target.value)} className="mt-1" />
                )}
                {field.type === "textarea" && (
                  <textarea value={String((editing as Record<string, unknown>)[field.key] ?? "")} onChange={(e) => updateField(field.key, e.target.value)} className="mt-1 w-full border border-border rounded-md p-3 min-h-[100px]" />
                )}
                {field.type === "richtext" && (
                  <div className="mt-1">
                    <RichTextEditor content={String((editing as Record<string, unknown>)[field.key] ?? "")} onChange={(html) => updateField(field.key, html)} />
                  </div>
                )}
                {field.type === "image" && (
                  <MediaUploader value={String((editing as Record<string, unknown>)[field.key] ?? "")} onChange={(url) => updateField(field.key, url)} />
                )}
                {field.type === "boolean" && (
                  <div className="mt-2">
                    <Switch checked={Boolean((editing as Record<string, unknown>)[field.key])} onCheckedChange={(v) => updateField(field.key, v)} />
                  </div>
                )}
              </div>
            ))}
            <Button onClick={saveEdit}>Apply Changes</Button>
          </CardContent>
        </Card>
      )}

      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              {fields.slice(0, 3).map((f) => (
                <th key={f.key} className="text-left p-3 font-medium">{f.label}</th>
              ))}
              <th className="text-right p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t hover:bg-muted/50">
                {fields.slice(0, 3).map((f) => (
                  <td key={f.key} className="p-3">{getDisplayValue(item, f)}</td>
                ))}
                <td className="p-3 text-right">
                  <Button variant="ghost" size="icon" onClick={() => setEditing({ ...item })}><Edit className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" onClick={() => deleteItem(item.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { generateId };
