"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Settings } from "@/types";

interface ThemeCustomizerProps {
  settings: Settings;
  onChange: (settings: Settings) => void;
}

const fonts = ["Inter", "Roboto", "Open Sans", "Lato", "Poppins", "Montserrat", "Georgia", "Times New Roman"];

export function ThemeCustomizer({ settings, onChange }: ThemeCustomizerProps) {
  const update = (key: keyof Settings, value: string) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <h3 className="font-semibold">Colors</h3>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label>Primary Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={settings.primaryColor}
                onChange={(e) => update("primaryColor", e.target.value)}
                className="h-10 w-14 rounded border cursor-pointer"
              />
              <Input value={settings.primaryColor} onChange={(e) => update("primaryColor", e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Secondary Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={settings.secondaryColor}
                onChange={(e) => update("secondaryColor", e.target.value)}
                className="h-10 w-14 rounded border cursor-pointer"
              />
              <Input value={settings.secondaryColor} onChange={(e) => update("secondaryColor", e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Accent Color</Label>
            <div className="flex gap-2">
              <input
                type="color"
                value={settings.accentColor}
                onChange={(e) => update("accentColor", e.target.value)}
                className="h-10 w-14 rounded border cursor-pointer"
              />
              <Input value={settings.accentColor} onChange={(e) => update("accentColor", e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold">Typography & Shape</h3>
        <div className="space-y-2">
          <Label>Font Family</Label>
          <Select value={settings.fontFamily} onValueChange={(v) => update("fontFamily", v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {fonts.map((font) => (
                <SelectItem key={font} value={font}>{font}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Border Radius: {settings.borderRadius}</Label>
          <input
            type="range"
            min="0"
            max="2"
            step="0.125"
            value={parseFloat(settings.borderRadius) || 0.5}
            onChange={(e) => update("borderRadius", `${e.target.value}rem`)}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label>Container Width</Label>
          <Input value={settings.containerWidth} onChange={(e) => update("containerWidth", e.target.value)} />
        </div>
      </div>

      <div className="md:col-span-2 rounded-lg border p-4" style={{
        backgroundColor: settings.secondaryColor,
        borderRadius: settings.borderRadius,
        fontFamily: settings.fontFamily,
      }}>
        <p className="text-white text-lg font-semibold mb-2">Preview</p>
        <button
          type="button"
          className="px-4 py-2 text-sm font-medium text-white"
          style={{ backgroundColor: settings.primaryColor, borderRadius: settings.borderRadius }}
        >
          Primary Button
        </button>
        <span
          className="ml-3 px-2 py-1 text-sm"
          style={{ backgroundColor: settings.accentColor, borderRadius: settings.borderRadius }}
        >
          Accent
        </span>
      </div>
    </div>
  );
}
