import { Link } from "react-router-dom";
export default function ContactsPage() {
  return (
    <>
      <h1>Доставка и контакты</h1>
      <div className="split">
        <section className="panel">
          <h2>Как получить заказ</h2>
          <h3>Доставка по Москве</h3>
          <p>
            Модели в наличии доставляем за 1-3 рабочих дня. Срок для других предметов согласуем при
            подтверждении.
          </p>
          <h3>Самовывоз</h3>
          <p>
            Сообщите о самовывозе в комментарии к заявке. Адрес и время можно согласовать при
            подтверждении.
          </p>
        </section>
        <section className="panel">
          <h2>Помощь с выбором</h2>
          <p>Пн-Пт, 10:00-19:00 по Москве</p>
          <p>hello@liniya.example</p>
          <p>Контакты и условия учебные. Заявки остаются в браузере.</p>
          <Link className="btn" to="/order?item=help">
            Задать вопрос
          </Link>
        </section>
      </div>
    </>
  );
}
