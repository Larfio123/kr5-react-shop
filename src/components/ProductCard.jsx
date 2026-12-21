import { Link, useLocation } from "react-router-dom";
import { Heart, Plus } from "lucide-react";
import { money, availability } from "../utils/productUtils";

export function Photo({ product, big = false }) {
  const src = import.meta.env.BASE_URL + "images/" + product.image;
  return (
    <img
      src={src + "-840.webp"}
      srcSet={src + "-420.webp 420w, " + src + "-840.webp 840w, " + src + "-1200.webp 1200w"}
      sizes={
        big
          ? "(min-width: 900px) 55vw, 100vw"
          : "(min-width: 1000px) 33vw, (min-width: 640px) 50vw, 100vw"
      }
      alt={product.title}
      width="1200"
      height="1000"
      loading={big ? "eager" : "lazy"}
    />
  );
}

export function Favorite({ product, shop }) {
  const saved = shop.favorites.includes(product.id);
  return (
    <button
      className="heart"
      aria-label={"Избранное, " + product.title}
      aria-pressed={saved}
      onClick={() => shop.toggle(product.id)}
    >
      <Heart fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export default function ProductCard({ product, shop }) {
  const location = useLocation();
  const path = "/catalog/" + product.id;
  const from = location.pathname === "/catalog" ? location.search : "";
  return (
    <article className="card">
      <div className="media">
        <Link to={path} state={{ from }}>
          <Photo product={product} />
        </Link>
        <span className="badge">{availability(product)}</span>
        <Favorite shop={shop} product={product} />
      </div>
      <div className="body">
        <small>{product.category}</small>
        <h3>
          <Link to={path} state={{ from }}>
            {product.title}
          </Link>
        </h3>
        <p>{product.description}</p>
        <div className="row">
          <strong>{money(product.price)}</strong>
          <button
            className="btn small"
            aria-label={"В корзину, " + product.title}
            onClick={() => shop.add(product)}
          >
            <Plus />В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
