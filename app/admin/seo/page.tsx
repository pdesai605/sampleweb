"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { useAdminData } from "@/hooks/use-admin-data";
import type { SEOData } from "@/types";

export default function SEOPage() {
  const { data, loading, saving, save, setData } = useAdminData<Record<string, SEOData>>("seo");

  if (loading || !data) return <div>Loading...</div>;

  const pages = Object.keys(data);

  const updatePage = (page: string, field: keyof SEOData, value: string) => {
    setData({ ...data, [page]: { ...data[page], [field]: value } });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">SEO Settings</h1>
          <p className="text-muted-foreground">Edit SEO metadata for all pages</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <Tabs defaultValue={pages[0]}>
        <TabsList className="flex-wrap h-auto">
          {pages.map((page) => (
            <TabsTrigger key={page} value={page} className="capitalize">{page}</TabsTrigger>
          ))}
        </TabsList>

        {pages.map((page) => (
          <TabsContent key={page} value={page} className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="capitalize">{page} Page SEO</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={data[page].title} onChange={(e) => updatePage(page, "title", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Canonical URL</Label>
                  <Input value={data[page].canonical ?? ""} onChange={(e) => updatePage(page, "canonical", e.target.value)} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Description</Label>
                  <Textarea value={data[page].description} onChange={(e) => updatePage(page, "description", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Keywords</Label>
                  <Input value={data[page].keywords ?? ""} onChange={(e) => updatePage(page, "keywords", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Robots</Label>
                  <Input value={data[page].robots ?? ""} onChange={(e) => updatePage(page, "robots", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>OG Title</Label>
                  <Input value={data[page].ogTitle ?? ""} onChange={(e) => updatePage(page, "ogTitle", e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>OG Description</Label>
                  <Input value={data[page].ogDescription ?? ""} onChange={(e) => updatePage(page, "ogDescription", e.target.value)} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>OG Image</Label>
                  <MediaUploader
                    value={data[page].ogImage ?? ""}
                    onChange={(url) => updatePage(page, "ogImage", url)}
                    folder="seo"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
