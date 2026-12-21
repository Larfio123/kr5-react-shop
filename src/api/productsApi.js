// Точки входа для замены JSON на серверные запросы.
export async function getProducts(signal) {
  const response = await fetch(import.meta.env.BASE_URL + "products.json", { signal });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const data = await response.json();
  if (
    !Array.isArray(data) ||
    !data.every(isProduct) ||
    new Set(data.map((p) => p.id)).size !== data.length
  ) {
    throw new Error("Некорректный формат каталога");
  }
  return data;
}

function isProduct(p) {
  const fields = ["title", "category", "image", "description", "material", "size"];
  return (
    Number.isSafeInteger(p?.id) &&
    p.id > 0 &&
    Number.isFinite(p.price) &&
    p.price >= 0 &&
    typeof p.isAvailable === "boolean" &&
    fields.every((key) => typeof p[key] === "string" && p[key].trim())
  );
}

export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return products.find((p) => String(p.id) === String(productId)) ?? null;
}
