import { useState, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useStoredState } from "../hooks/useStoredState";
import { emptyDraft, validDraft, validate } from "../utils/formValidation";
import { cartLines } from "../utils/productUtils";
import FormField from "../components/FormField";
import LoadState from "../components/LoadState";
import Bill from "../components/Bill";

export default function OrderPage({ shop }) {
  const request = useProducts();
  const [params] = useSearchParams();
  const item = params.get("item");
  if (!request.data) return <LoadState request={request} />;
  return <OrderForm key={item} products={request.data} cart={shop.cart} item={item} />;
}

function OrderForm({ products, cart, item }) {
  const cartItems = cartLines(products, cart);
  const options = [
    ["", "Выберите тему"],
    ["help", "Помощь с подбором"],
  ];
  if (cartItems.length) options.push(["cart", "Вся корзина"]);
  for (const p of products) options.push([String(p.id), p.title]);
  const choices = options.slice(1).map((pair) => pair[0]);

  const [draft, setDraft, storageError] = useStoredState("line5-draft", null, validDraft);
  const [fields, setFields] = useState(() => {
    const values = { ...emptyDraft, ...draft, consent: false };
    if (item) values.item = item;
    if (!choices.includes(values.item)) values.item = "";
    return values;
  });
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const errors = submitted ? validate(fields, choices) : {};
  const selected = products.find((p) => String(p.id) === fields.item);
  const lines = selected
    ? [{ product: selected, quantity: 1 }]
    : fields.item === "cart"
      ? cartItems
      : [];

  function change(event) {
    const { name, type, value, checked } = event.target;
    const next = { ...fields, [name]: type === "checkbox" ? checked : value };
    setFields(next);
    setStatus("");
    const saved = { ...next };
    delete saved.consent;
    setDraft(saved);
  }
  function reset(message) {
    setFields({ ...emptyDraft, consent: false });
    setDraft(null);
    setSubmitted(false);
    setStatus(message);
  }
  function submit(event) {
    event.preventDefault();
    const invalid = Object.keys(validate(fields, choices));
    setSubmitted(true);
    if (invalid.length) {
      event.currentTarget.elements.namedItem(invalid[0]).focus();
      setStatus("Проверьте поля: " + invalid.length);
      return;
    }
    setStatus("Подготовка...");
    timer.current = setTimeout(
      () => reset("Заявка подготовлена. Это демо, данные не отправлены. Черновик удалён."),
      650,
    );
  }
  const busy = status === "Подготовка...";
  function input(name) {
    return { name, value: fields[name], onChange: change, error: errors[name], required: true };
  }
  return (
    <>
      <h1>Заявка</h1>
      <div className="split">
        <form className="panel" noValidate onSubmit={submit}>
          <h2>Контактные данные</h2>
          <p>
            Используйте вымышленные данные. Черновик хранится в этом браузере до очистки или успешной
            проверки.
          </p>
          {storageError && <p role="alert">Сохранение черновика недоступно.</p>}
          <fieldset disabled={busy}>
            <FormField {...input("name")} label="Имя" autoComplete="name" maxLength={70} />
            <FormField {...input("email")} type="email" label="Электронная почта" autoComplete="email" />
            <FormField
              {...input("phone")}
              type="tel"
              label="Телефон"
              placeholder="+7 900 123-45-67"
              autoComplete="tel"
            />
            <FormField {...input("item")} options={options} label="Товар или тема" />
            <FormField
              {...input("message")}
              required={fields.item === "help"}
              type="textarea"
              label={fields.item === "help" ? "Ваш вопрос" : "Комментарий (необязательно)"}
            />
            <FormField {...input("consent")} type="checkbox" label="Согласен на обработку данных" />
            <div className="actions">
              <button className="btn" type="submit">
                {busy ? "Подготовка..." : "Подготовить заявку"}
              </button>
              <button type="button" className="link" onClick={() => reset("Черновик удалён.")}>
                Очистить черновик
              </button>
            </div>
          </fieldset>
          <p className="status" role="status">
            {status}
          </p>
        </form>
        <aside className="panel">
          <h2>Ваш выбор</h2>
          {lines.length > 0 ? (
            <>
              {lines.map(({ product, quantity }) => (
                <p key={product.id}>
                  {product.title} × {quantity}
                </p>
              ))}
              <Bill lines={lines} />
            </>
          ) : (
            <p>
              {fields.item === "help" ? "Консультация по подбору" : "Выберите предмет или тему заявки."}
            </p>
          )}
          <Link className="link" to="/cart">
            Открыть корзину
          </Link>
        </aside>
      </div>
    </>
  );
}
