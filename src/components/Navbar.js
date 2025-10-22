import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <div className="navbar__brand">Gia Phả</div>

        <ul className="navbar__menu">
          <li className="navbar__item"><Link className="navbar__link" to="/">Trang chủ</Link></li>
          <li className="navbar__item"><Link className="navbar__link" to="/about">Giới thiệu</Link></li>
        </ul>

        <div className="navbar__right">
          {!user ? (
            <>
              <Link className="navbar__btn" to="/login">Đăng nhập</Link>
              <Link className="navbar__btn navbar__btn--primary" to="/register">Đăng ký</Link>
            </>
          ) : (
            <>
              <Link className="navbar__link navbar__username" to="/my-tree">Cây gia phả của tôi</Link>
              <span className="navbar__welcome">Chào, {user.username}</span>
              <button className="navbar__logout" onClick={handleLogout}>Đăng xuất</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
