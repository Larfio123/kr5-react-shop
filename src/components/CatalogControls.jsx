export default function CatalogControls({ filters, change, categories, reset }) {
  return (
    <form className="panel filters" role="search" onSubmit={(e) => e.preventDefault()}>
      <label>
        Поиск по названию
        <input
          type="search"
          placeholder="Например, лампа"
          value={filters.search}
          onChange={(e) => change("q", e.target.value)}
        />
      </label>
      <label>
        Категория
        <select value={filters.category} onChange={(e) => change("category", e.target.value)}>
          <option value="">Все категории</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label>
        Сортировка
        <select value={filters.sort} onChange={(e) => change("sort", e.target.value)}>
          <option value="">По умолчанию</option>
          <option value="asc">Сначала дешевле</option>
          <option value="desc">Сначала дороже</option>
          <option value="name">По названию</option>
        </select>
      </label>
      <div className="row">
        <label className="check">
          <input
            type="checkbox"
            checked={filters.stock}
            onChange={(e) => change("stock", e.target.checked ? "1" : "")}
          />
          В наличии
        </label>
        <button type="button" className="link" onClick={reset}>
          Сбросить всё
        </button>
      </div>
    </form>
  );
}
