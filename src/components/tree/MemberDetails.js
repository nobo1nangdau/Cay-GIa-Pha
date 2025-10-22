import React from "react";
import "../../styles/memberdetails.scss";

export default function MemberDetails({ member, members, onClose }) {
  // 1. Tìm người sinh thành (Parent)
  const parent = members.find((m) => m.id === member.parentId);
  
  // 2. Tìm người vợ/chồng (Spouse/Partner) - Dùng spouseId
  const spouse = members.find((m) => m.id === member.spouseId && !m.deleted);

  // 3. Tìm con cái (Children)
  const children = members.filter((m) => m.parentId === member.id && !m.deleted);

  // 4. Tìm anh chị em (Siblings) - Những người cùng parentId, trừ bản thân
  const siblings = members.filter(
    (m) => m.parentId === member.parentId && m.id !== member.id && !m.deleted
  );

  return (
    <div className="member-details my-tree__card">
      <h3>Chi tiết: {member.fullName}</h3>
      <div className="member-details__content">
        
        {/* THÔNG TIN CÁ NHÂN */}
        <div className="member-details__group">
            <p><strong>Năm sinh:</strong> {member.year}</p>
            <p><strong>Quan hệ:</strong> {member.relationship || "Chưa xác định"}</p>
            <p><strong>Giới tính:</strong> {member.gender}</p>
            <p><strong>Thứ mấy:</strong> {member.order || "Không có"}</p>
        </div>
        
        {/* MỐI QUAN HỆ TRÊN */}
        <div className="member-details__group">
            <h4>Mối quan hệ</h4>
            <p>
                {/* Đổi nhãn thành "Người sinh thành" */}
                <strong>Người sinh thành:</strong>{" "}
                {parent ? parent.fullName : "Không có (Gốc)"}
            </p>
            <p>
                {/* Hiển thị vợ/chồng */}
                <strong>Vợ/Chồng:</strong>{" "}
                {spouse ? spouse.fullName : "Độc thân"}
            </p>
        </div>

        {/* ANH CHỊ EM */}
        <h4>Anh/Chị/Em</h4>
        {siblings.length === 0 ? <p>Không có anh/chị/em ruột.</p> :
          <ul className="member-details__list">
            {siblings.map(s => <li key={s.id}>{s.fullName} ({s.year})</li>)}
          </ul>
        }

        {/* CON CÁI */}
        <h4>Con cháu trực hệ</h4>
        {children.length === 0 ? <p>Không có con cháu trực hệ.</p> :
          <ul className="member-details__list">
            {children.map(c => <li key={c.id}>{c.fullName} ({c.year})</li>)}
          </ul>
        }
      </div>

      <div className="member-details__actions">
        <button className="btn" onClick={onClose}>Đóng</button>
      </div>
    </div>
  );
}