import { totals, money } from "../utils/productUtils";

export default function Bill({ lines }) {
  const { subtotal, discount, total } = totals(lines);
  return (
    <div className="bill">
      <div className="row">
        <span>Стоимость</span>
        <span>{money(subtotal)}</span>
      </div>
      <div className="row">
        <span>Скидка {discount > 0 ? "10%" : ""}</span>
        <span>{money(discount)}</span>
      </div>
      <div className="row">
        <strong>Итого</strong>
        <strong>{money(total)}</strong>
      </div>
    </div>
  );
}
