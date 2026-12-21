import { Link, NavLink } from "react-router-dom";
import { useRef, useState } from "react";
import { Heart, ShoppingBag, Menu, X } from "lucide-react";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Линия, на главную">
      <img src={import.meta.env.BASE_URL + "images/logo-ribbon.svg"} alt="" />
      <span>Линия</span>
    </Link>
  );
}

export default function Header({ shop }) {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  const count = Object.values(shop.cart).reduce((sum, n) => sum + n, 0);
  function closeMenu(e) {
    if (e.key === "Escape" && open) {
      setOpen(false);
      button.current.focus();
    }
  }
  return (
    <header
      onKeyDown={closeMenu}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="container bar">
        <Brand />
        <div className="tools">
          <NavLink to="/favorites" aria-label={"Избранное, " + shop.favorites.length}>
            <Heart />
            {shop.favorites.length > 0 && <b>{shop.favorites.length}</b>}
          </NavLink>
          <NavLink to="/cart" aria-label={"Корзина, " + count}>
            <ShoppingBag />
            <span>Корзина</span>
            <b>{count}</b>
          </NavLink>
          <button
            ref={button}
            className="menu"
            aria-label="Меню"
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          id="nav"
          className={open ? "open" : ""}
          aria-label="Навигация"
          onClick={() => setOpen(false)}
        >
          <NavLink to="/">Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/order">Заявка</NavLink>
          <NavLink to="/contacts">Контакты</NavLink>
        </nav>
      </div>
    </header>
  );
}
