"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { DataKey } from "@/types";
import { fetchData, updateData } from "@/lib/data-client";

interface CMSContextType {
  cache: Record<string, unknown>;
  loading: boolean;
  getData: <T>(key: DataKey) => Promise<T>;
  saveData: <T>(key: DataKey, data: T) => Promise<T>;
  invalidate: (key: DataKey) => void;
}

const CMSContext = createContext<CMSContextType | null>(null);

export function CMSProvider({ children }: { children: ReactNode }) {
  const [cache, setCache] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(false);

  const getData = useCallback(async <T,>(key: DataKey): Promise<T> => {
    if (cache[key]) return cache[key] as T;
    setLoading(true);
    try {
      const data = await fetchData<T>(key);
      setCache((prev) => ({ ...prev, [key]: data }));
      return data;
    } finally {
      setLoading(false);
    }
  }, [cache]);

  const saveData = useCallback(async <T,>(key: DataKey, data: T): Promise<T> => {
    setLoading(true);
    try {
      const result = await updateData<T>(key, data);
      setCache((prev) => ({ ...prev, [key]: result }));
      return result;
    } finally {
      setLoading(false);
    }
  }, []);

  const invalidate = useCallback((key: DataKey) => {
    setCache((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  return (
    <CMSContext.Provider value={{ cache, loading, getData, saveData, invalidate }}>
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const ctx = useContext(CMSContext);
  if (!ctx) throw new Error("useCMS must be used within CMSProvider");
  return ctx;
}
