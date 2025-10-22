// src/components/tree/MemberForm.jsx
import React, { useState, useEffect } from "react";
import "../../styles/memberform.scss";

export default function MemberForm({ member, onSave, onCancel, reference, allMembers = [] }) {
  const isNew = !member;

  // Khởi tạo form ban đầu
  const initial = member
    ? { ...member }
    : {
        fullName: "",
        year: "",
        relationship: reference ? "Con" : "Chồng", // mặc định là con nếu có reference
        order: 1,
        gender: "male",
        parentId: null,
        spouseOfId: null,
        deleted: false,
      };

  const [form, setForm] = useState(initial);

  // Cập nhật lại form khi member/reference thay đổi
  useEffect(() => {
    setForm(initial);
    // eslint-disable-next-line
  }, [member, reference]);

  // Xác định loại hành động
  const isAddingSpouse = isNew && reference && form.relationship === "Vợ/Chồng";
  const isAddingChild = isNew && reference && form.relationship === "Con";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: name === "order" ? Number(value) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) return alert("Vui lòng nhập họ và tên");

    const payload = { ...form };

    // Gán parentId hoặc spouseOfId tùy loại quan hệ
    if (isAddingChild && reference) {
      payload.parentId = reference.id;
      payload.spouseOfId = null;
    }
    if (isAddingSpouse && reference) {
      payload.spouseOfId = reference.id;
      payload.parentId = null;
      // tự động giới tính ngược lại nếu có reference
      if (reference.gender === "male") payload.gender = "female";
      else if (reference.gender === "female") payload.gender = "male";
    }

    // Chuẩn hóa dữ liệu rỗng
    if (payload.parentId === "") payload.parentId = null;

    onSave(payload, isNew);
  };

  const title = !isNew
    ? "Cập nhật thành viên"
    : isAddingSpouse
    ? `Thêm vợ/chồng cho ${reference?.fullName}`
    : reference
    ? `Thêm thành viên có quan hệ với ${reference?.fullName}`
    : "Thêm thành viên gốc";

  return (
    <form className="member-form" onSubmit={handleSubmit}>
      <h3 className="member-form__title">{title}</h3>

      <label className="member-form__label">
        Họ và tên
        <input
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          className="member-form__input"
        />
      </label>

      <label className="member-form__label">
        Năm sinh
        <input
          name="year"
          value={form.year}
          onChange={handleChange}
          className="member-form__input"
        />
      </label>

      <label className="member-form__label">
        Quan hệ
        <select
          name="relationship"
          value={form.relationship}
          onChange={handleChange}
          className="member-form__input"
        >
          <option value="Vợ/Chồng">Vợ/Chồng</option>
          <option value="Con">Con</option>
        </select>
      </label>

      <label className="member-form__label">
        Thứ mấy (1–12)
        <input
          name="order"
          type="number"
          min="1"
          max="12"
          value={form.order}
          onChange={handleChange}
          className="member-form__input"
        />
      </label>

      <label className="member-form__label">
        Giới tính
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="member-form__input"
        >
          <option value="male">Nam</option>
          <option value="female">Nữ</option>
          <option value="other">Khác</option>
        </select>
      </label>

      <div className="member-form__actions">
        <button type="submit" className="btn btn--primary">
          {isNew ? "Xác nhận" : "Lưu"}
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Hủy bỏ
        </button>
      </div>
    </form>
  );
}
