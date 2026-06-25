"use client";

import { useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useAdminData } from "@/hooks/use-admin-data";
import { generateId } from "@/lib/utils";
import type { FAQ } from "@/types";

export default function FAQPage() {
  const { data, loading, saving, save, setData } = useAdminData<FAQ[]>("faq");
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  if (loading || !data) return <div>Loading...</div>;

  const openNew = () => {
    setEditing({ id: generateId(), question: "", answer: "", order: data.length });
    setDialogOpen(true);
  };

  const openEdit = (item: FAQ) => {
    setEditing({ ...item });
    setDialogOpen(true);
  };

  const saveItem = () => {
    if (!editing) return;
    const exists = data.find((f) => f.id === editing.id);
    const updated = exists ? data.map((f) => (f.id === editing.id ? editing : f)) : [...data, editing];
    setData(updated);
    setDialogOpen(false);
    setEditing(null);
  };

  const columns: Column<FAQ>[] = [
    { key: "question", header: "Question", sortable: true },
    { key: "answer", header: "Answer", render: (item) => item.answer.replace(/<[^>]*>/g, "").slice(0, 60) + "..." },
    { key: "order", header: "Order", sortable: true },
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
          <h1 className="text-2xl font-bold">FAQ</h1>
          <p className="text-muted-foreground">Manage frequently asked questions</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={openNew} variant="outline"><Plus className="h-4 w-4 mr-2" />Add</Button>
          <Button onClick={() => save(data)} disabled={saving}>Save All</Button>
        </div>
      </div>

      <DataTable data={data} columns={columns} searchKeys={["question"]} />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing?.question || "New FAQ"}</DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label>Question</Label>
                <Input value={editing.question} onChange={(e) => setEditing({ ...editing, question: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Answer</Label>
                <RichTextEditor content={editing.answer} onChange={(html) => setEditing({ ...editing, answer: html })} />
              </div>
              <div className="space-y-2">
                <Label>Order</Label>
                <Input type="number" value={editing.order} onChange={(e) => setEditing({ ...editing, order: parseInt(e.target.value) || 0 })} />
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
            setData(data.filter((f) => f.id !== deleteId));
            setDeleteId(null);
          }
        }}
      />
    </div>
  );
}
