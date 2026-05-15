// Lightweight client-side mock store backed by localStorage.
// Replace with real Supabase hooks when wiring backend.
import { useEffect, useState, useCallback } from "react";

export type DocStatus = "verified" | "pending" | "rejected";
export type DocCategory =
  | "Aadhaar Card"
  | "PAN Card"
  | "Marksheet"
  | "Voter ID"
  | "Bank Documents"
  | "Other Files";

export interface VaultDoc {
  id: string;
  name: string;
  category: DocCategory;
  uploadedAt: string;
  status: DocStatus;
  score: number;
  size: number;
  type: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  verified: boolean;
}

const KEYS = {
  user: "ga_user",
  pin: "ga_vault_pin",
  unlocked: "ga_vault_unlocked",
  docs: "ga_docs",
  theme: "ga_theme",
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new StorageEvent("storage", { key }));
}

export function useLocal<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === key) setValue(read(key, fallback));
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [key, fallback]);
  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        write(key, v);
        return v;
      });
    },
    [key],
  );
  return [value, update] as const;
}

export const auth = {
  get(): User | null {
    return read<User | null>(KEYS.user, null);
  },
  signIn(name: string, email: string) {
    const user: User = {
      id: crypto.randomUUID(),
      name,
      email,
      verified: true,
    };
    write(KEYS.user, user);
    return user;
  },
  signOut() {
    localStorage.removeItem(KEYS.user);
    window.dispatchEvent(new StorageEvent("storage", { key: KEYS.user }));
  },
};

export const vault = {
  hasPin: () => !!read<string | null>(KEYS.pin, null),
  setPin: (pin: string) => write(KEYS.pin, pin),
  checkPin: (pin: string) => read<string | null>(KEYS.pin, null) === pin,
  isUnlocked: () => read<boolean>(KEYS.unlocked, false),
  unlock: () => write(KEYS.unlocked, true),
  lock: () => write(KEYS.unlocked, false),
};

export const STORAGE_KEYS = KEYS;

export const SEED_DOCS: VaultDoc[] = [
  {
    id: "1",
    name: "Aadhaar_Card.pdf",
    category: "Aadhaar Card",
    uploadedAt: new Date(Date.now() - 86400000 * 12).toISOString(),
    status: "verified",
    score: 96,
    size: 245_000,
    type: "application/pdf",
  },
  {
    id: "2",
    name: "PAN_Card.png",
    category: "PAN Card",
    uploadedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    status: "verified",
    score: 88,
    size: 120_000,
    type: "image/png",
  },
  {
    id: "3",
    name: "Class12_Marksheet.pdf",
    category: "Marksheet",
    uploadedAt: new Date(Date.now() - 86400000 * 30).toISOString(),
    status: "pending",
    score: 64,
    size: 880_000,
    type: "application/pdf",
  },
];
