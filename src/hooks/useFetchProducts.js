import { useState, useEffect, useCallback } from "react";

const API_URL = "http://localhost:3001/coffee";

// ── useCoffee: all CRUD operations ──
export function useCoffee() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCoffees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
      const data = await res.json();
      setCoffees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCoffees(); }, [fetchCoffees]);

  const addCoffee = useCallback(async (newCoffee) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCoffee),
      });
      if (!res.ok) throw new Error("Failed to add product");
      const created = await res.json();
      setCoffees((prev) => [...prev, created]);
      return { success: true, data: created };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const updateCoffee = useCallback(async (id, updates) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed to update product");
      const updated = await res.json();
      setCoffees((prev) => prev.map((c) => (c.id === id ? updated : c)));
      return { success: true, data: updated };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  const deleteCoffee = useCallback(async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete product");
      setCoffees((prev) => prev.filter((c) => c.id !== id));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, []);

  return { coffees, loading, error, refetch: fetchCoffees, addCoffee, updateCoffee, deleteCoffee };
}

// ── useToast: notification system ──
export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  return { toast, showToast };
}

// ── useSearch: dynamic client-side filtering ──
export function useSearch(items, keys) {
  const [query, setQuery] = useState("");

  const filtered = items.filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return keys.some((key) =>
      String(item[key] ?? "").toLowerCase().includes(q)
    );
  });

  return { query, setQuery, filtered };
}

// ── useStoreInfo: fetch store metadata ──
export function useStoreInfo() {
  const [storeInfo, setStoreInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/store_info")
      .then((r) => r.json())
      .then((data) => { setStoreInfo(data[0] ?? null); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { storeInfo, loading };
}