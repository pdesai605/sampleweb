"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { useAdminData } from "@/hooks/use-admin-data";
import type { FooterData } from "@/types";

export default function FooterPage() {
  const { data, loading, saving, save, setData } = useAdminData<FooterData>("footer");

  if (loading || !data) return <div>Loading...</div>;

  const updateColumn = (index: number, field: string, value: string) => {
    const columns = [...data.columns];
    columns[index] = { ...columns[index], [field]: value };
    setData({ ...data, columns });
  };

  const updateColumnLink = (colIndex: number, linkIndex: number, field: string, value: string) => {
    const columns = [...data.columns];
    const links = [...columns[colIndex].links];
    links[linkIndex] = { ...links[linkIndex], [field]: value };
    columns[colIndex] = { ...columns[colIndex], links };
    setData({ ...data, columns });
  };

  const addColumn = () => {
    setData({ ...data, columns: [...data.columns, { title: "New Column", links: [{ label: "Link", href: "/" }] }] });
  };

  const addLink = (colIndex: number) => {
    const columns = [...data.columns];
    columns[colIndex].links.push({ label: "New Link", href: "/" });
    setData({ ...data, columns });
  };

  const removeColumn = (index: number) => {
    setData({ ...data, columns: data.columns.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Footer</h1>
          <p className="text-muted-foreground">Edit footer content and links</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <Card>
        <CardContent className="grid gap-4 pt-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea value={data.description} onChange={(e) => setData({ ...data, description: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Copyright</Label>
            <Input value={data.copyright} onChange={(e) => setData({ ...data, copyright: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <Label>Logo</Label>
            <MediaUploader value={data.logo} onChange={(url) => setData({ ...data, logo: url })} folder="footer" />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Columns</h2>
        <Button onClick={addColumn} variant="outline" size="sm"><Plus className="h-4 w-4 mr-2" />Add Column</Button>
      </div>

      {data.columns.map((col, colIndex) => (
        <Card key={colIndex}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">{col.title}</CardTitle>
            <Button variant="ghost" size="icon" onClick={() => removeColumn(colIndex)}>
              <Trash2 className="h-4 w-4 text-red-600" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label>Column Title</Label>
              <Input value={col.title} onChange={(e) => updateColumn(colIndex, "title", e.target.value)} />
            </div>
            {col.links.map((link, linkIndex) => (
              <div key={linkIndex} className="grid grid-cols-2 gap-3">
                <Input
                  value={link.label}
                  onChange={(e) => updateColumnLink(colIndex, linkIndex, "label", e.target.value)}
                  placeholder="Label"
                />
                <Input
                  value={link.href}
                  onChange={(e) => updateColumnLink(colIndex, linkIndex, "href", e.target.value)}
                  placeholder="URL"
                />
              </div>
            ))}
            <Button onClick={() => addLink(colIndex)} variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />Add Link
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
