"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeCustomizer } from "@/components/admin/ThemeCustomizer";
import { useAdminData } from "@/hooks/use-admin-data";
import type { Settings } from "@/types";

export default function AppearancePage() {
  const { data, loading, saving, save, setData } = useAdminData<Settings>("settings");

  if (loading || !data) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Appearance</h1>
          <p className="text-muted-foreground">Customize theme colors, fonts, and styling</p>
        </div>
        <Button onClick={() => save(data)} disabled={saving}>Save Changes</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Theme Customizer</CardTitle>
        </CardHeader>
        <CardContent>
          <ThemeCustomizer settings={data} onChange={setData} />
        </CardContent>
      </Card>
    </div>
  );
}
