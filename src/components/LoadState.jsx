export default function LoadState({ request }) {
  if (request.error)
    return (
      <section className="panel center" role="alert">
        <h2>Не удалось загрузить товары</h2>
        <p>Проверьте соединение и повторите попытку.</p>
        <button className="btn" onClick={request.retry}>
          Повторить загрузку
        </button>
      </section>
    );
  return (
    <div className="loading" role="status">
      <p>Загружаем товары...</p>
      <div className="grid">
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}
