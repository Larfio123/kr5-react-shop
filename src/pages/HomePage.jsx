import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductList from "../components/ProductList";
import LoadState from "../components/LoadState";
import { Photo } from "../components/ProductCard";

export default function HomePage({ shop }) {
  const request = useProducts();
  const [index, setIndex] = useState(0);
  if (!request.data) return <LoadState request={request} />;
  if (!request.data.length) return <h1>Коллекция пока пуста</h1>;
  const slides = request.data.filter((p) => [2, 4, 8].includes(p.id));
  if (!slides.length) slides.push(request.data[0]);
  const current = slides[index % slides.length];
  return (
    <>
      <section className="hero">
        <div className="copy">
          <span className="eyebrow">Интерьерная коллекция</span>
          <h1>Дом начинается с деталей</h1>
          <p>Мебель, свет и декор для утреннего кофе, долгих разговоров и тихих вечеров.</p>
          <Link className="btn" to="/catalog">
            Смотреть каталог <ArrowRight />
          </Link>
        </div>
        <div className="heroPhoto">
          <Photo big product={current} />
          <div className="slider">
            <Link aria-live="polite" to={"/catalog/" + current.id}>
              {current.title} <ArrowUpRight />
            </Link>
            {slides.length > 1 && (
              <div>
                <button
                  aria-label="Предыдущий товар"
                  onClick={() => setIndex((index + slides.length - 1) % slides.length)}
                >
                  <ChevronLeft />
                </button>
                <button
                  aria-label="Следующий товар"
                  onClick={() => setIndex((index + 1) % slides.length)}
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="row sectionTitle">
        <h2>Выбор недели</h2>
        <Link className="link" to="/catalog">
          Весь каталог <ArrowRight />
        </Link>
      </div>
      <ProductList products={request.data.slice(0, 3)} shop={shop} />
    </>
  );
}
