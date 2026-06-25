"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminData } from "@/hooks/use-admin-data";
import type { ContactInfo } from "@/types";

export default function ContactPage() {
  const { data, loading, saving, save, setData } = useAdminData<ContactInfo>("contact");

  if (loading || !data) return <div>Loading...</div>;

  const updateArray = (field: "phones" | "emails", index: number, value: string) => {
    const arr = [...data[field]];
    arr[index] = value;
    setData({ ...data, [field]: arr });
  };

  const addToArray = (field: "phones" | "emails") => {
    setData({ ...data, [field]: [...data[field], ""] });
  };

  const removeFromArray = (field: "phones" | "emails", index: number) => {
    setData({ ...data, [field]: data[field].filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Contact</h1>
          <p className="text-muted-foreground">Edit contact information</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <Card>
        <CardContent className="grid gap-4 pt-6 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <Label>Address</Label>
            <Textarea value={data.address} onChange={(e) => setData({ ...data, address: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Office Hours</Label>
            <Input value={data.officeHours} onChange={(e) => setData({ ...data, officeHours: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Map Embed URL</Label>
            <Input value={data.mapEmbed} onChange={(e) => setData({ ...data, mapEmbed: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Map Latitude</Label>
            <Input type="number" value={data.mapLat} onChange={(e) => setData({ ...data, mapLat: parseFloat(e.target.value) || 0 })} />
          </div>
          <div className="space-y-2">
            <Label>Map Longitude</Label>
            <Input type="number" value={data.mapLng} onChange={(e) => setData({ ...data, mapLng: parseFloat(e.target.value) || 0 })} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Phone Numbers</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.phones.map((phone, i) => (
            <div key={i} className="flex gap-2">
              <Input value={phone} onChange={(e) => updateArray("phones", i, e.target.value)} />
              <Button variant="ghost" size="icon" onClick={() => removeFromArray("phones", i)}>
                <Trash2 className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          ))}
          <Button onClick={() => addToArray("phones")} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />Add Phone
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Email Addresses</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data.emails.map((email, i) => (
            <div key={i} className="flex gap-2">
              <Input value={email} onChange={(e) => updateArray("emails", i, e.target.value)} />
              <Button variant="ghost" size="icon" onClick={() => removeFromArray("emails", i)}>
                <Trash2 className="h-4 w-4 text-red-600" />
              </Button>
            </div>
          ))}
          <Button onClick={() => addToArray("emails")} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />Add Email
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
