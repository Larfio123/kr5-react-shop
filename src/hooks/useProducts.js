import { useEffect, useState } from "react";
import { getProducts, getProductById } from "../api/productsApi";

export function useProducts(id) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const request = id ? getProductById(id, signal) : getProducts(signal);
    request
      .then((data) => {
        if (!signal.aborted) setResult({ id, attempt, data });
      })
      .catch(() => {
        if (!signal.aborted) setResult({ id, attempt, error: true });
      });
    return () => controller.abort();
  }, [id, attempt]);
  const loading = !result || result.id !== id || result.attempt !== attempt;
  return {
    loading,
    error: !loading && result.error,
    data: loading ? null : result.data,
    retry: () => setAttempt((n) => n + 1),
  };
}
