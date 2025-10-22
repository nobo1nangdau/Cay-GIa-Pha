import React from "react";
import "../../styles/memberlist.scss"

export default function MemberList({ members, onSelect, selected }) {
  if (!members || members.length === 0) {
    return <div className="member-list member-list--empty">Chưa có ai trong cây gia phả.</div>;
  }

  // render flat list (you can change to hierarchical UI later)
  return (
    <ul className="member-list">
      {members.filter(m=>!m.deleted).map(m => (
        <li
          key={m.id}
          className={`member-list__item ${selected?.id === m.id ? 'member-list__item--active' : ''}`}
          onClick={() => onSelect(m)}
        >
          <div className="member-list__name">{m.fullName}</div>
          <div className="member-list__meta">{m.relationship || ""} - {m.year}</div>
        </li>
      ))}
    </ul>
  );
}
