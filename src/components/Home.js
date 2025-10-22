import React, { useContext } from "react";
// Đảm bảo bạn import file SCSS chính của ứng dụng tại App.js hoặc tương tự
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="home">
      {!user ? (
        // BEM Block: home__intro
        <div className="home__intro">
          <div className="home__intro-content">
            <h1 className="home__intro-title">Chào mừng đến với Cây Gia Phả Online 🌳</h1>
            <p className="home__intro-desc">
              Tạo, lưu trữ và kết nối dòng tộc của bạn. Nơi lịch sử gia đình được gìn giữ qua nhiều thế hệ.
            </p>
            {/* Element: home__intro-cta-group */}
            <div className="home__intro-cta-group">
              <a href="/login" className="home__intro-cta home__intro-cta--login">Đăng Nhập</a>
              <a href="/register" className="home__intro-cta home__intro-cta--register">Đăng Ký Thành Viên</a>
            </div>
          </div>
          {/* Element: home__intro-image */}
          <div className="home__intro-image">
             {/*  */}
          </div>
        </div>
      ) : (
        // BEM Block: home__welcome
        <div className="home__welcome">
          <h2 className="home__welcome-message">Xin chào {user.username}! 👋</h2>
          <p className="home__welcome-text">Bây giờ bạn có thể truy cập và quản lý cây gia phả của mình.</p>
          <a href="/my-tree" className="home__welcome-cta">Quản Lý Gia Phả Ngay</a>
        </div>
      )}
    </div>
  );
}