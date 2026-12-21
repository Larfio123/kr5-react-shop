import { useStoredState } from "./useStoredState";
import { useState, useEffect } from "react";

function validCart(value) {
  return (
    value &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.entries(value).every(
      ([id, n]) =>
        Number.isSafeInteger(Number(id)) && Number(id) > 0 && Number.isInteger(n) && n > 0 && n <= 99,
    )
  );
}

export function useShop() {
  const [cart, setCart, cartError] = useStoredState("line5-cart", {}, validCart);
  const [favorites, setFavorites, favError] = useStoredState(
    "line5-favorites",
    [],
    (v) => Array.isArray(v) && v.every(Number.isSafeInteger),
  );
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 2400);
    return () => clearTimeout(timeout);
  }, [notice]);

  function changeQuantity(id, quantity) {
    const next = { ...cart };
    if (quantity <= 0) delete next[id];
    else next[id] = Math.min(99, quantity);
    setCart(next);
  }
  function add(product) {
    const quantity = cart[product.id] || 0;
    changeQuantity(product.id, quantity + 1);
    setNotice({ message: quantity >= 99 ? "Максимум 99 единиц" : product.title + " в корзине" });
  }
  function toggle(id) {
    setFavorites((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));
  }
  return { cart, changeQuantity, add, favorites, toggle, notice, storageError: cartError || favError };
}
