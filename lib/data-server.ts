import fs from "fs/promises";
import path from "path";
import type { DataKey } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");

export async function readData<T>(key: DataKey): Promise<T> {
  const filePath = path.join(DATA_DIR, `${key}.json`);
  try {
    const content = await fs.readFile(filePath, "utf-8");
    return JSON.parse(content) as T;
  } catch {
    return {} as T;
  }
}

export async function writeData<T>(key: DataKey, data: T): Promise<void> {
  const filePath = path.join(DATA_DIR, `${key}.json`);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function readAllData(): Promise<Record<string, unknown>> {
  const files = await fs.readdir(DATA_DIR);
  const result: Record<string, unknown> = {};
  for (const file of files) {
    if (file.endsWith(".json")) {
      const key = file.replace(".json", "");
      const content = await fs.readFile(path.join(DATA_DIR, file), "utf-8");
      result[key] = JSON.parse(content);
    }
  }
  return result;
}
