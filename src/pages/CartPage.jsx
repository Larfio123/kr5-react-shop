import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { cartLines, money, availability } from "../utils/productUtils";
import LoadState from "../components/LoadState";
import Bill from "../components/Bill";

export default function CartPage({ shop }) {
  const request = useProducts();
  if (!request.data) return <LoadState request={request} />;
  const lines = cartLines(request.data, shop.cart);
  return (
    <>
      <h1>Корзина</h1>
      {lines.length === 0 ? (
        <div className="panel center">
          <h2>Корзина пуста</h2>
          <Link className="btn" to="/catalog">
            В каталог
          </Link>
        </div>
      ) : (
        <div className="split">
          <section aria-label="Состав корзины">
            {lines.map(({ product, quantity }) => {
              const { id, title, price } = product;
              return (
                <article className="panel cartItem" key={id}>
                  <img src={import.meta.env.BASE_URL + "images/" + product.image + "-420.webp"} alt="" />
                  <div>
                    <h2>
                      <Link to={"/catalog/" + id}>{title}</Link>
                    </h2>
                    <small>
                      {availability(product)} · {money(price)} за шт.
                    </small>
                    <div className="actions">
                      <button
                        aria-label={"Уменьшить, " + title}
                        disabled={quantity === 1}
                        onClick={() => shop.changeQuantity(id, quantity - 1)}
                      >
                        <Minus />
                      </button>
                      <span>{quantity}</span>
                      <button
                        aria-label={"Увеличить, " + title}
                        disabled={quantity === 99}
                        onClick={() => shop.changeQuantity(id, quantity + 1)}
                      >
                        <Plus />
                      </button>
                      <button
                        aria-label={"Удалить, " + title}
                        onClick={() => shop.changeQuantity(id, 0)}
                      >
                        <Trash2 />
                      </button>
                    </div>
                  </div>
                  <strong>{money(price * quantity)}</strong>
                </article>
              );
            })}
            <Link to="/catalog" className="link">
              Продолжить покупки
            </Link>
          </section>
          <aside className="panel">
            <h2>Ваш заказ</h2>
            <Bill lines={lines} />
            <p>При заказе от 30 000 ₽ скидка 10% применяется автоматически.</p>
            <Link className="btn" to="/order?item=cart">
              Оформить заявку
            </Link>
          </aside>
        </div>
      )}
    </>
  );
}
