import { useState, useEffect } from "react";

export function useStoredState(key, initial, valid) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return valid(saved) ? saved : initial;
    } catch {
      return initial;
    }
  });
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [key, value]);
  return [value, setValue, failed];
}
