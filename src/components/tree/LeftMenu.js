import React from "react";
import "../../styles/leftmenu.scss";

// 💡 Đã thêm membersCount vào props
export default function LeftMenu({ onMode, selected, membersCount, onDelete }) {
  // Logic mới: Nút "Thêm mới" chỉ bị vô hiệu hóa khi CÓ thành viên VÀ CHƯA chọn thành viên nào.
  // Điều này cho phép:
  // 1. Thêm con khi đã chọn thành viên (selected !== null)
  // 2. Thêm thành viên gốc khi danh sách trống (membersCount === 0)
  const isAddDisabled = membersCount > 0 && !selected;

  return (
    <div className="left-menu">
      <h3 className="left-menu__title">Chức năng</h3>

      <ul className="left-menu__list">
        <li>
          <button 
            className="btn left-menu__btn" 
            onClick={() => onMode("add")} 
            disabled={isAddDisabled} // 👈 Logic đã sửa
            title="Thêm mới"
          >
            <span>➕</span> Thêm mới
          </button>
        </li>

        <li>
          <button className="btn left-menu__btn" onClick={() => onMode("update")} disabled={!selected} title="Cập nhật">
            <span>✏️</span> Cập nhật
          </button>
        </li>

        <li>
          <button className="btn left-menu__btn" onClick={() => onMode("move")} disabled={!selected} title="Di chuyển">
            <span>🔀</span> Di chuyển
          </button>
        </li>

        <li>
          <button className="btn left-menu__btn" onClick={onDelete} disabled={!selected} title="Xóa thành viên">
            <span>❌</span> Xóa
          </button>
        </li>

        <li>
          <button className="btn left-menu__btn" onClick={() => onMode("details")} disabled={!selected} title="Xem chi tiết">
            <span>👁️</span> Xem chi tiết
          </button>
        </li>

        <li>
          <button className="btn left-menu__btn" onClick={() => onMode("viewGen")} disabled={!selected} title="Xem đến đời">
            <span>🌳</span> Xem đến đời
          </button>
        </li>
      </ul>

      <div className="left-menu__info">
        {selected ? (
          <p>Đang chọn: <strong>{selected.fullName}</strong></p>
        ) : (
          <p>Chưa chọn thành viên nào</p>
        )}
      </div>
    </div>
  );
}