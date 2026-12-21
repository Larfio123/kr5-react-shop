import { Link } from "react-router-dom";
export default function NotFoundPage({ product = false }) {
  return (
    <div className="center panel">
      <span className="eyebrow">404</span>
      <h1>{product ? "Товар не найден" : "Страница не найдена"}</h1>
      <Link className="btn" to="/catalog">
        В каталог
      </Link>
    </div>
  );
}
