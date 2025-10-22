// src/components/tree/RootPairForm.jsx
import React, { useState } from "react";

export default function RootPairForm({ onCreate, onCancel }) {
  const [male, setMale] = useState({ fullName: "", year: "", gender: "male", relationship: "Chồng" });
  const [female, setFemale] = useState({ fullName: "", year: "", gender: "female", relationship: "Vợ" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!male.fullName || !female.fullName) return alert("Nhập họ tên cả hai người");
    onCreate(male, female);
  };

  return (
    <form className="root-pair-form" onSubmit={handleSubmit}>
      <div className="root-pair-form__cols">
        <div className="root-pair-form__col">
          <h4>Người Nam</h4>
          <label>Họ và tên</label>
          <input value={male.fullName} onChange={(e)=> setMale({...male, fullName: e.target.value})} />
          <label>Năm sinh</label>
          <input value={male.year} onChange={(e)=> setMale({...male, year: e.target.value})} />
        </div>

        <div className="root-pair-form__col">
          <h4>Người Nữ</h4>
          <label>Họ và tên</label>
          <input value={female.fullName} onChange={(e)=> setFemale({...female, fullName: e.target.value})} />
          <label>Năm sinh</label>
          <input value={female.year} onChange={(e)=> setFemale({...female, year: e.target.value})} />
        </div>
      </div>

      <div className="root-pair-form__actions">
        <button type="button" className="btn btn--secondary" onClick={onCancel}>Hủy</button>
        <button type="submit" className="btn">Tạo cặp gốc</button>
      </div>
    </form>
  );
}
