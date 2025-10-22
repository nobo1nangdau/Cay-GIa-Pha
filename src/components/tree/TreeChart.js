import React, { useMemo } from "react";
import "../../styles/treechart.scss";

// Chuẩn hóa dữ liệu
function normalize(members = []) {
  return members.map((m) => ({
    ...m,
    id: Number(m.id),
    parentId: m.parentId ? Number(m.parentId) : null,
    spouseIds: Array.isArray(m.spouseIds)
      ? m.spouseIds.map((x) => Number(x))
      : m.spouseId
      ? [Number(m.spouseId)]
      : [],
    deleted: !!m.deleted,
  }));
}

/**
 * Xây dựng cây gia phả hỗ trợ nhiều vợ/chồng + con cái chia đúng theo từng cặp
 */
function buildCoupleTree(members = []) {
  const nodesById = {};
  members.forEach((m) => (nodesById[m.id] = { ...m }));

  const groups = {}; // key -> { id, members, children }
  const memberGroups = {}; // id -> group keys

  // 1️⃣ Tạo nhóm cho từng cặp vợ chồng
  members.forEach((m) => {
    if (m.spouseIds?.length) {
      m.spouseIds.forEach((sid) => {
        const spouse = nodesById[sid];
        if (!spouse) return;
        const a = Math.min(m.id, sid);
        const b = Math.max(m.id, sid);
        const key = `couple_${a}_${b}`;
        if (!groups[key]) {
          groups[key] = { id: key, members: [nodesById[a], nodesById[b]], children: [] };
        }
        memberGroups[m.id] = [...(memberGroups[m.id] || []), key];
        memberGroups[sid] = [...(memberGroups[sid] || []), key];
      });
    } else {
      // Người độc thân
      const key = `single_${m.id}`;
      if (!groups[key]) {
        groups[key] = { id: key, members: [nodesById[m.id]], children: [] };
      }
      memberGroups[m.id] = [...(memberGroups[m.id] || []), key];
    }
  });

  // 2️⃣ Gắn con vào đúng nhóm cha/mẹ
  members.forEach((child) => {
    if (!child.parentId) return;
    const parent = nodesById[child.parentId];
    if (!parent) return;

    const parentGroups = memberGroups[parent.id] || [];
    if (parentGroups.length > 0) {
      // Ưu tiên nhóm có cả cha & mẹ (2 người)
      const coupleGroup = parentGroups.find((g) => groups[g].members.length > 1) || parentGroups[0];
      groups[coupleGroup].children.push(child);
    }
  });

  // 3️⃣ Đánh dấu nhóm nào là con
  const groupIsChild = {};
  Object.values(groups).forEach((g) => {
    g.children.forEach((c) => {
      const cGroups = memberGroups[c.id];
      if (cGroups) cGroups.forEach((cg) => (groupIsChild[cg] = true));
    });
  });

  const roots = Object.values(groups).filter((g) => !groupIsChild[g.id]);

  // 4️⃣ Đệ quy chuyển con thành nhóm con
  const finalize = (grp) => {
    const newChildren = [];
    grp.children.forEach((child) => {
      const cGroups = memberGroups[child.id];
      if (cGroups?.length) {
        cGroups.forEach((cg) => {
          if (!newChildren.find((x) => x.id === cg)) newChildren.push(groups[cg]);
        });
      } else {
        const key = `single_${child.id}`;
        if (!groups[key]) groups[key] = { id: key, members: [child], children: [] };
        newChildren.push(groups[key]);
      }
    });
    grp.children = newChildren;
    grp.children.forEach(finalize);
  };

  roots.forEach(finalize);
  return roots;
}

export default function TreeChart({ members = [] }) {
  const clean = useMemo(() => normalize(members).filter((m) => !m.deleted), [members]);
  const roots = useMemo(() => buildCoupleTree(clean), [clean]);

  if (!clean.length) return <div className="tree-chart__empty">Chưa có dữ liệu cây gia phả.</div>;

  const renderGroup = (group) => (
    <li className="tree-group" key={group.id}>
      <div className="group-card">
        <div className="group-members">
          {group.members.map((m) => (
            <div
              key={m.id}
              className={`member-card ${m.gender === "female" ? "female" : "male"}`}
            >
              <div className="member-card__name">{m.fullName}</div>
              {m.year && <div className="member-card__year">({m.year})</div>}
            </div>
          ))}
        </div>
      </div>

      {group.children?.length > 0 && (
        <ul className="group-children">{group.children.map((cg) => renderGroup(cg))}</ul>
      )}
    </li>
  );

  return (
    <div className="tree-chart">
      <ul className="tree-roots">{roots.map((r) => renderGroup(r))}</ul>
    </div>
  );
}
