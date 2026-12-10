import { useCallback, useEffect, useState } from "react";
import { trackEvent } from "../lib/analytics";

const WISHLIST_STORAGE_KEY = "kte_wishlist_ids_v1";

function readStoredWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function useWishlist() {
  const [ids, setIds] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : readStoredWishlist()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Storage unavailable or private browsing; keep in-memory state cleanly
    }
  }, [ids]);

  const toggleItem = useCallback((id: string) => {
    setIds((prev) => {
      const exists = prev.includes(id);
      trackEvent("wishlist_toggle", { id, added: !exists });
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearWishlist = useCallback(() => {
    setIds([]);
  }, []);

  return {
    wishlistIds: ids,
    count: ids.length,
    isWishlisted: (id: string) => ids.includes(id),
    toggleItem,
    removeItem,
    clearWishlist,
  };
}
