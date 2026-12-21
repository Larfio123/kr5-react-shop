export const money = (price) => price.toLocaleString("ru-RU") + " ₽";
export const availability = (p) => (p.isAvailable ? "В наличии" : "Под заказ");

export function filterProducts(products, { search, category, stock, sort }) {
  const query = search.trim().toLowerCase();
  const list = products.filter(
    (p) =>
      p.title.toLowerCase().includes(query) &&
      (!category || p.category === category) &&
      (!stock || p.isAvailable),
  );
  if (sort === "asc") list.sort((a, b) => a.price - b.price);
  if (sort === "desc") list.sort((a, b) => b.price - a.price);
  if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  return list;
}

export function cartLines(products, cart) {
  return products.filter((p) => cart[p.id]).map((product) => ({ product, quantity: cart[product.id] }));
}

export function totals(lines) {
  const subtotal = lines.reduce((sum, row) => sum + row.product.price * row.quantity, 0);
  const discount = subtotal >= 30000 ? Math.round(subtotal * 0.1) : 0;
  return { subtotal, discount, total: subtotal - discount };
}
