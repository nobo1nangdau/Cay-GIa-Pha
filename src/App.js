import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About"; // 👈 Thêm dòng này
import MyTree from "./pages/MyTree";
import { AuthProvider } from "./context/AuthContext";
import "./styles/index.scss";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} /> {/* 👈 Thêm dòng này */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-tree" element={<MyTree />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
