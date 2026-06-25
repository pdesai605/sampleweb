import type { DataKey } from "@/types";

export async function fetchData<T>(key: DataKey): Promise<T> {
  const res = await fetch(`/api/data/${key}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch ${key}`);
  return res.json();
}

export async function updateData<T>(key: DataKey, data: T): Promise<T> {
  const res = await fetch(`/api/data/${key}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Failed to update ${key}`);
  return res.json();
}

export async function backupAllData(): Promise<Record<string, unknown>> {
  const res = await fetch("/api/data/backup");
  if (!res.ok) throw new Error("Failed to backup data");
  return res.json();
}
