import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { filterProducts } from "../utils/productUtils";
import ProductList from "../components/ProductList";
import CatalogControls from "../components/CatalogControls";
import LoadState from "../components/LoadState";

export default function CatalogPage({ shop, saved = false }) {
  const request = useProducts();
  const [params, setParams] = useSearchParams();
  const categories = [...new Set(request.data?.map((p) => p.category))];
  const category = params.get("category");
  const sort = params.get("sort");
  const filters = {
    search: params.get("q") || "",
    category: categories.includes(category) ? category : "",
    sort: ["asc", "desc", "name"].includes(sort) ? sort : "",
    stock: params.get("stock") === "1",
  };
  function change(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  function reset() {
    setParams({}, { replace: true });
  }
  if (!request.data) return <LoadState request={request} />;
  const all = request.data;
  const source = saved ? all.filter((p) => shop.favorites.includes(p.id)) : all;
  const list = filterProducts(source, filters);
  return (
    <>
      <h1>{saved ? "Избранное" : "Каталог"}</h1>
      {!source.length ? (
        <section className="panel center">
          <h2>{saved ? "Здесь пока пусто" : "Товаров пока нет"}</h2>
          {saved && (
            <>
              <p>Нажмите на сердце в карточке, чтобы сохранить предмет.</p>
              <Link className="btn" to="/catalog">
                В каталог
              </Link>
            </>
          )}
        </section>
      ) : (
        <>
          <CatalogControls filters={filters} categories={categories} change={change} reset={reset} />
          <div className="row summary">
            <h2 aria-live="polite">
              Найдено: {list.length} из {source.length}
            </h2>
            <small>Скидка 10% от 30 000 ₽</small>
          </div>
          {list.length ? (
            <ProductList products={list} shop={shop} />
          ) : (
            <div className="panel center">
              <h2>Ничего не найдено</h2>
              <p>Измените запрос или выберите другую категорию.</p>
              <button className="btn" onClick={reset}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
