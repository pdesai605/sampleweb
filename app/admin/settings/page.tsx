"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { useAdminData } from "@/hooks/use-admin-data";
import type { Settings } from "@/types";

export default function SettingsPage() {
  const { data, loading, saving, save, setData } = useAdminData<Settings>("settings");

  if (loading || !data) return <div>Loading...</div>;

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setData({ ...data, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">General Settings</h1>
          <p className="text-muted-foreground">Configure site-wide settings</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <Card>
        <CardContent className="grid gap-4 pt-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Site Name</Label>
            <Input value={data.siteName} onChange={(e) => update("siteName", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Container Width</Label>
            <Input value={data.containerWidth} onChange={(e) => update("containerWidth", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Logo</Label>
            <MediaUploader value={data.logo} onChange={(url) => update("logo", url)} folder="settings" />
          </div>
          <div className="space-y-2">
            <Label>Favicon</Label>
            <MediaUploader value={data.favicon} onChange={(url) => update("favicon", url)} folder="settings" />
          </div>
          <div className="space-y-2">
            <Label>Header Style</Label>
            <Select value={data.headerStyle} onValueChange={(v) => update("headerStyle", v as Settings["headerStyle"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="transparent">Transparent</SelectItem>
                <SelectItem value="solid">Solid</SelectItem>
                <SelectItem value="sticky">Sticky</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Footer Style</Label>
            <Select value={data.footerStyle} onValueChange={(v) => update("footerStyle", v as Settings["footerStyle"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="light">Light</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Button Style</Label>
            <Select value={data.buttonStyle} onValueChange={(v) => update("buttonStyle", v as Settings["buttonStyle"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="rounded">Rounded</SelectItem>
                <SelectItem value="pill">Pill</SelectItem>
                <SelectItem value="square">Square</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Card Style</Label>
            <Select value={data.cardStyle} onValueChange={(v) => update("cardStyle", v as Settings["cardStyle"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="elevated">Elevated</SelectItem>
                <SelectItem value="flat">Flat</SelectItem>
                <SelectItem value="bordered">Bordered</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>Cookie Message</Label>
            <Textarea value={data.cookieMessage} onChange={(e) => update("cookieMessage", e.target.value)} />
          </div>
          <div className="flex items-center gap-3">
            <Switch checked={data.animationsEnabled} onCheckedChange={(c) => update("animationsEnabled", c)} />
            <Label>Animations Enabled</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch checked={data.maintenanceMode} onCheckedChange={(c) => update("maintenanceMode", c)} />
            <Label>Maintenance Mode</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
