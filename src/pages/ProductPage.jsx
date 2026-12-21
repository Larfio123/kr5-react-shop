import { Link, useParams, useLocation } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { money, availability, totals } from "../utils/productUtils";
import { Photo, Favorite } from "../components/ProductCard";
import LoadState from "../components/LoadState";
import NotFoundPage from "./NotFoundPage";

export default function ProductPage({ shop }) {
  const { state } = useLocation();
  const { productId } = useParams();
  const request = useProducts(productId);
  if (request.loading || request.error) return <LoadState request={request} />;
  const product = request.data;
  if (!product) return <NotFoundPage product />;
  const bill = totals([{ product, quantity: 1 }]);
  return (
    <>
      <Link className="link back" to={{ pathname: "/catalog", search: state?.from || "" }}>
        <ArrowLeft />В каталог
      </Link>
      <div className="split detail">
        <div className="media">
          <Photo big product={product} />
          <Favorite shop={shop} product={product} />
        </div>
        <section>
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <dl>
            {[
              ["Материал", product.material],
              ["Размер", product.size],
              ["Наличие", availability(product)],
            ].map(([label, value]) => (
              <div key={label} className="row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <strong className="price">{money(product.price)}</strong>
          {bill.discount > 0 && <p>Со скидкой 10%: {money(bill.total)}</p>}
          <div className="actions">
            <button className="btn" onClick={() => shop.add(product)}>
              <ShoppingBag />В корзину
            </button>
            <Link className="btn outline" to={"/order?item=" + product.id}>
              Оставить заявку
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
