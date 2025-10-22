import React, { useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom"; // Import Link
import { AuthContext } from "../context/AuthContext";
import "../styles/login.scss"; // Import SCSS

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Đây là cách gọi API giả lập (ví dụ dùng json-server), bạn nên thay bằng POST API thực tế
    try {
      const res = await axios.get(
        `http://localhost:3002/users?username=${form.username}&password=${form.password}`
      );
      if (res.data.length > 0) {
        setUser(res.data[0]);
        navigate("/");
      } else {
        alert("Sai tên đăng nhập hoặc mật khẩu");
      }
    } catch (error) {
        alert("Có lỗi xảy ra khi kết nối đến máy chủ.");
    }
  };

  return (
    // Bọc form trong container để căn giữa trang
    <div className="login-page"> 
      <div className="login">
        <form className="login__form" onSubmit={handleSubmit}>
          <h2 className="login__title">Đăng Nhập Hệ Thống</h2>
          
          <div className="login__group">
            <label htmlFor="username">Tên đăng nhập</label>
            <input
              id="username"
              type="text"
              name="username"
              className="login__input"
              placeholder="Nhập tên đăng nhập"
              onChange={handleChange}
              required
            />
          </div>

          <div className="login__group">
            <label htmlFor="password">Mật khẩu</label>
            <input
              id="password"
              type="password"
              name="password"
              className="login__input"
              placeholder="Nhập mật khẩu"
              onChange={handleChange}
              required
            />
          </div>

          <Link to="/forgot-password" className="login__forgot-link">Quên mật khẩu?</Link>

          <button type="submit" className="login__btn">Đăng nhập</button>
        </form>

        {/* Phần kêu gọi hành động đăng ký */}
        <div className="login__register-prompt">
          <p>Bạn chưa có tài khoản?</p>
          <Link to="/register" className="login__register-link">Đăng ký tại đây</Link>
        </div>
      </div>
    </div>
  );
}