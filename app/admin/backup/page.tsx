"use client";

import { useRef } from "react";
import { Download, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { backupAllData } from "@/lib/data-client";

export default function BackupPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = async () => {
    try {
      const data = await backupAllData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cms-backup-${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Backup exported successfully");
    } catch {
      toast.error("Failed to export backup");
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);

      const keys = Object.keys(data);
      let success = 0;

      for (const key of keys) {
        try {
          const res = await fetch(`/api/data/${key}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data[key]),
          });
          if (res.ok) success++;
        } catch {
          // skip invalid keys
        }
      }

      toast.success(`Imported ${success} of ${keys.length} data files`);
    } catch {
      toast.error("Failed to import backup. Check file format.");
    }

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Backup & Restore</h1>
        <p className="text-muted-foreground">Export or import all CMS data as JSON</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Export Backup</CardTitle>
            <CardDescription>Download all CMS data as a JSON file</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />Export JSON Backup
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Import Backup</CardTitle>
            <CardDescription>Restore CMS data from a JSON backup file</CardDescription>
          </CardHeader>
          <CardContent>
            <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            <Button onClick={() => fileInputRef.current?.click()} variant="outline">
              <Upload className="h-4 w-4 mr-2" />Import JSON Backup
            </Button>
            <p className="text-xs text-muted-foreground mt-3">
              Warning: This will overwrite existing data for all matching keys in the backup file.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
