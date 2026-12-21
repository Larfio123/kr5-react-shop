import ProductCard from "./ProductCard";
export default function ProductList({ products, shop }) {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} shop={shop} />
      ))}
    </div>
  );
}
