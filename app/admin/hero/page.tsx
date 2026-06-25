"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { useAdminData } from "@/hooks/use-admin-data";
import { generateId } from "@/lib/utils";
import type { HeroData, HeroSlide } from "@/types";

export default function HeroPage() {
  const { data, loading, saving, save, setData } = useAdminData<HeroData>("hero");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  if (loading || !data) return <div>Loading...</div>;

  const updateSlide = (id: string, updates: Partial<HeroSlide>) => {
    setData({
      ...data,
      slides: data.slides.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    });
  };

  const addSlide = () => {
    const newSlide: HeroSlide = {
      id: generateId(),
      image: "/placeholders/hero-1.svg",
      title: "New Slide",
      subtitle: "Subtitle",
      order: data.slides.length,
    };
    setData({ ...data, slides: [...data.slides, newSlide] });
  };

  const removeSlide = (id: string) => {
    setData({ ...data, slides: data.slides.filter((s) => s.id !== id) });
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Hero Section</h1>
          <p className="text-muted-foreground">Manage hero slides and settings</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <Tabs defaultValue="slides">
        <TabsList>
          <TabsTrigger value="slides">Slides</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="slides" className="space-y-4 mt-4">
          <Button onClick={addSlide} variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />Add Slide
          </Button>

          {data.slides.map((slide) => (
            <Card key={slide.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Slide {slide.order + 1}</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setDeleteId(slide.id)}>
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input value={slide.title} onChange={(e) => updateSlide(slide.id, { title: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label>Subtitle</Label>
                    <Input value={slide.subtitle} onChange={(e) => updateSlide(slide.id, { subtitle: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>CTA Primary Label</Label>
                      <Input
                        value={slide.ctaPrimary?.label ?? ""}
                        onChange={(e) => updateSlide(slide.id, { ctaPrimary: { label: e.target.value, href: slide.ctaPrimary?.href ?? "/" } })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>CTA Primary Link</Label>
                      <Input
                        value={slide.ctaPrimary?.href ?? ""}
                        onChange={(e) => updateSlide(slide.id, { ctaPrimary: { label: slide.ctaPrimary?.label ?? "", href: e.target.value } })}
                      />
                    </div>
                  </div>
                </div>
                <MediaUploader value={slide.image} onChange={(url) => updateSlide(slide.id, { image: url })} folder="hero" />
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="settings" className="space-y-4 mt-4">
          <Card>
            <CardContent className="grid gap-4 pt-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Headline</Label>
                <Input value={data.headline} onChange={(e) => setData({ ...data, headline: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Subheadline</Label>
                <Input value={data.subheadline} onChange={(e) => setData({ ...data, subheadline: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Height</Label>
                <Select value={data.height} onValueChange={(v) => setData({ ...data, height: v as HeroData["height"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Animation</Label>
                <Select value={data.animation} onValueChange={(v) => setData({ ...data, animation: v as HeroData["animation"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fade">Fade</SelectItem>
                    <SelectItem value="slide">Slide</SelectItem>
                    <SelectItem value="zoom">Zoom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Overlay Opacity: {data.overlayOpacity}</Label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={data.overlayOpacity}
                  onChange={(e) => setData({ ...data, overlayOpacity: parseFloat(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={data.particlesEnabled}
                  onCheckedChange={(checked) => setData({ ...data, particlesEnabled: checked })}
                />
                <Label>Particles Enabled</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={() => deleteId && removeSlide(deleteId)}
      />
    </div>
  );
}
