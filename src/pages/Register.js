import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom"; // Import Link
import "../styles/register.scss";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    email: "",
    clanName: "", // Tên dòng họ
    address: "", // Địa chỉ
    isPublic: false, // Công khai gia phả
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ 
      ...form, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Mật khẩu nhập lại không khớp.");
      return;
    }
    
    // Tạo object data mới không bao gồm confirmPassword
    const { confirmPassword, ...dataToSubmit } = form;

    try {
      // Giả lập gửi toàn bộ data đăng ký (thông tin user + clan)
      await axios.post("http://localhost:3002/users", dataToSubmit); 
      alert("Đăng ký thành công! Hãy đăng nhập để bắt đầu.");
      navigate("/login");
    } catch (error) {
      alert("Đăng ký thất bại. Vui lòng thử lại.");
    }
  };

  return (
    <div className="register-page">
      <div className="register">
        <form className="register__form" onSubmit={handleSubmit}>
          <h2 className="register__title">Đăng Ký Thành Viên</h2>
          
          {/* Thông tin tài khoản */}
          <div className="register__section">
            <h3 className="register__section-title">Thông tin tài khoản</h3>
            
            <div className="register__group">
              <label htmlFor="username">Tên đăng nhập *</label>
              <input type="text" id="username" name="username" className="register__input" placeholder="Tên đăng nhập" onChange={handleChange} required />
            </div>

            <div className="register__group">
              <label htmlFor="password">Mật khẩu *</label>
              <input type="password" id="password" name="password" className="register__input" placeholder="Mật khẩu" onChange={handleChange} required />
            </div>

            <div className="register__group">
              <label htmlFor="confirmPassword">Nhập lại mật khẩu *</label>
              <input type="password" id="confirmPassword" name="confirmPassword" className="register__input" placeholder="Nhập lại mật khẩu" onChange={handleChange} required />
            </div>
            
            <div className="register__group">
              <label htmlFor="email">Địa chỉ email *</label>
              <input type="email" id="email" name="email" className="register__input" placeholder="Địa chỉ email" onChange={handleChange} required />
            </div>
          </div>

          {/* Thông tin dòng họ */}
          <div className="register__section">
            <h3 className="register__section-title">Thông tin dòng họ</h3>
            
            <div className="register__group">
              <label htmlFor="clanName">Tên dòng họ *</label>
              <input type="text" id="clanName" name="clanName" className="register__input" placeholder="Tên dòng họ (Ví dụ: Dòng họ Nguyễn)" onChange={handleChange} required />
            </div>

            <div className="register__group">
              <label htmlFor="address">Địa chỉ *</label>
              <input type="text" id="address" name="address" className="register__input" placeholder="Địa chỉ (Ví dụ: Thôn Đình, Thanh Xuân, Hà Nội)" onChange={handleChange} required />
            </div>

            <div className="register__group register__group--checkbox">
              <input type="checkbox" id="isPublic" name="isPublic" className="register__checkbox" checked={form.isPublic} onChange={handleChange} />
              <label htmlFor="isPublic" className="register__checkbox-label">Tất cả người dùng đều xem được cây gia phả của bạn</label>
            </div>
          </div>

          <div className="register__button-group">
            <button type="submit" className="register__btn register__btn--submit">Đăng ký</button>
            <button type="reset" className="register__btn register__btn--reset">Reset</button>
          </div>
        </form>

        {/* Liên kết đăng nhập */}
        <div className="register__login-prompt">
          <p>Nếu bạn có tài khoản rồi thì <Link to="/login" className="register__login-link">Đăng nhập</Link></p>
        </div>
      </div>
    </div>
  );
}