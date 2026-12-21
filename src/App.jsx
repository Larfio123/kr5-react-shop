import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { useShop } from "./hooks/useShop";
import Header, { Brand } from "./components/Header";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import NotFoundPage from "./pages/NotFoundPage";
import ContactsPage from "./pages/ContactsPage";

export default function App() {
  const shop = useShop();
  const { pathname } = useLocation();
  useEffect(() => {
    const titles = {
      "/": "Предметы для дома",
      "/catalog": "Каталог",
      "/favorites": "Избранное",
      "/cart": "Корзина",
      "/contacts": "Доставка и контакты",
      "/order": "Заявка",
    };
    const title =
      titles[pathname] || (pathname.startsWith("/catalog/") ? "Товар" : "Страница не найдена");
    document.title = title + " | Линия";
    window.scrollTo(0, 0);
    document.getElementById("main").focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main").focus();
        }}
      >
        К содержанию
      </a>
      <Header shop={shop} key={pathname} />
      {shop.storageError && <p role="alert">Настройки браузера не позволяют сохранить выбор.</p>}
      <main id="main" className="container" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage shop={shop} />} />
          <Route path="/catalog" element={<CatalogPage shop={shop} />} />
          <Route path="/catalog/:productId" element={<ProductPage shop={shop} />} />
          <Route path="/favorites" element={<CatalogPage shop={shop} saved />} />
          <Route path="/cart" element={<CartPage shop={shop} />} />
          <Route path="/order" element={<OrderPage shop={shop} />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <div role="status" className="toast">
        {shop.notice?.message}
      </div>
      <footer>
        <div className="container footer">
          <Brand />
          <Link to="/catalog">Каталог</Link>
          <Link to="/contacts">Доставка и контакты</Link>
          <small>© Линия, 2026 · Учебный магазин</small>
        </div>
      </footer>
    </>
  );
}
