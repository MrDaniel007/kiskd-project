
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useSelector } from 'react-redux';
import "./Header.scss"
import logo from "../../assets/svg/logo.svg"
import search from "../../assets/image/searchb.png"
import account from "../../assets/image/accountb.png"
import Burger from '../burger/Burger'
import like from "../../assets/image/like.png"
import carts from "../../assets/image/carts.png"
import filter from "../../assets/image/filter.png"

// firebase
import { auth } from "../../firebase"
import { onAuthStateChanged } from "firebase/auth"

function Header() {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.body.className = darkMode ? "dark-theme" : "light-theme";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);



  const [isOpen, setIsOpen] = useState(false)
  const [showMenu, setShowMenu] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const getInitials = (name) => {
    if (!name) return "";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0];
    return parts[0][0] + parts[1][0];
  };

  const favoriteCount = useSelector((state) => state.kicks.favorites.length);

  const cartCount = useSelector(state => state.cart.list.reduce((sum, i) => sum + i.quantity, 0));



  const handleClose = () => {
    setShowMenu(false);
  };

  return (
    <>
      <div data-aos="flip-right" data-aos-delay="100" className='header'>
        <div className='links'>
          {/* Бургер */}
          <div className="burger" onClick={() => { setIsOpen(!isOpen); console.log(isOpen); }}>
            ☰
          </div>
          <nav className="nav-home">
            <Link className='New-rubik link-underline' to="/">New Drops 1 <span className='rubik'></span></Link>
            <Link className='link-header link-underline' to="/men">Men</Link>
            <Link className='link-header2 link-underline' to="/women">Women</Link>
          </nav>
        </div>

        <img className='logo' src={logo} alt="" />

       <div className='search'>
  {/* Скрываем поиск и фильтр на мобилках (уйдут в бургер) */}
  <Link to="/searchpage" className="hide-mobile">
    <img className='search-icon' src={search} alt="Search" />
  </Link>
  
  <Link to="/listing" className="hide-mobile">
    <img className='filter-header' src={filter} alt="Filter" />
  </Link>

  {/* ЛОГИКА: Если НЕ зареган — иконка аккаунта (только на ПК). 
      Если зареган — на мобилках вместо аккаунта появятся Лайк и Корзина */}
  {!user ? (
    <Link to="/login" className="hide-mobile">
      <img className="account" src={account} alt="Account" />
    </Link>
  ) : null}

  {/* Эти две иконки остаются ВСЕГДА (на мобилках они заменят аккаунт) */}
  <Link to="/like">
    <div className="icon-wrapper">
      <img className="like-header" src={like} alt="Like" />
      {favoriteCount > 0 && <span className="badge">{favoriteCount}</span>}
    </div>
  </Link>

  <Link to="/cart">
    <div className="icon-wrapper">
      <img className="cart-header" src={carts} alt="Cart" />
      {cartCount > 0 && <span className="badge">{cartCount}</span>}
    </div>
  </Link>
</div>
      </div>
      <Burger isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}

export default Header