"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn, generateId } from "@/lib/utils";
import { fetchData, updateData } from "@/lib/data-client";
import type { MediaFile } from "@/types";

interface MediaUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  className?: string;
  accept?: Record<string, string[]>;
}

export function MediaUploader({
  value,
  onChange,
  folder = "uploads",
  className,
  accept = { "image/*": [".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp"] },
}: MediaUploaderProps) {
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      try {
        const reader = new FileReader();
        reader.onload = async () => {
          const base64 = reader.result as string;
          const mediaFiles = await fetchData<MediaFile[]>("media");
          const newFile: MediaFile = {
            id: generateId(),
            name: file.name,
            url: base64,
            type: file.type.startsWith("video") ? "video" : file.type.startsWith("image") ? "image" : "document",
            folder,
            tags: [],
            size: file.size,
            createdAt: new Date().toISOString().split("T")[0],
          };
          await updateData("media", [...mediaFiles, newFile]);
          onChange(base64);
          toast.success("File uploaded");
        };
        reader.readAsDataURL(file);
      } catch {
        toast.error("Upload failed");
      }
    },
    [folder, onChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxFiles: 1,
  });

  return (
    <div className={cn("space-y-3", className)}>
      {value && (
        <div className="relative rounded-md border overflow-hidden">
          {value.startsWith("data:image") || value.match(/\.(svg|png|jpg|jpeg|gif|webp)/i) ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Preview" className="max-h-48 w-full object-cover" />
          ) : (
            <div className="p-4 text-sm text-muted-foreground truncate">{value}</div>
          )}
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 h-7 w-7"
            onClick={() => onChange("")}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}

      <div
        {...getRootProps()}
        className={cn(
          "flex flex-col items-center justify-center rounded-md border-2 border-dashed p-6 cursor-pointer transition-colors",
          isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
        )}
      >
        <input {...getInputProps()} />
        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
        <p className="text-sm text-muted-foreground">
          {isDragActive ? "Drop file here" : "Drag & drop or click to upload"}
        </p>
      </div>

      <input
        type="text"
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Or enter image URL"
        className="w-full text-sm border border-border rounded-md px-3 py-2"
      />
    </div>
  );
}
