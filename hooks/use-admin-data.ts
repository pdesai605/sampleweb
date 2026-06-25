"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { fetchData, updateData } from "@/lib/data-client";
import type { DataKey } from "@/types";

export function useAdminData<T>(key: DataKey) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchData<T>(key);
      setData(result);
    } catch {
      toast.error(`Failed to load ${key}`);
    } finally {
      setLoading(false);
    }
  }, [key]);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(
    async (newData: T, message = "Saved successfully") => {
      try {
        setSaving(true);
        const result = await updateData<T>(key, newData);
        setData(result);
        toast.success(message);
        return true;
      } catch {
        toast.error(`Failed to save ${key}`);
        return false;
      } finally {
        setSaving(false);
      }
    },
    [key]
  );

  return { data, loading, saving, save, reload: load, setData };
}
