import React, { useEffect, useState, useContext } from "react";
import { api } from "../api";
import { AuthContext } from "../context/AuthContext";

import LeftMenu from "../components/tree/LeftMenu";
import MemberList from "../components/tree/MemberList";
import MemberForm from "../components/tree/MemberForm";
import MemberDetails from "../components/tree/MemberDetails";
import TreeChart from "../components/tree/TreeChart";
import RootPairForm from "../components/tree/RootPairForm"; // <-- new

import "../styles/mytree.scss";

export default function MyTree() {
  const { user } = useContext(AuthContext);
  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [mode, setMode] = useState(null);

  // load members của user
  const fetchMembers = async () => {
    if (!user?.id) return;
    const res = await api.get(`/members?userId=${user.id}`);
    setMembers(res.data || []);
  };

  useEffect(() => {
    fetchMembers();
    // eslint-disable-next-line
  }, [user]);

  const handleSelect = (member) => {
    setSelected(member);
    setMode("details");
  };

  const handleMode = (m) => setMode(m);

  // lưu thêm/cập nhật (MemberForm tiếp tục dùng)
// trong MyTree.js: thay thế handleSave cũ
const handleSave = async (data, isNew) => {
  if (!user?.id) return alert("Chưa xác định user");
  // clone và chuẩn hoá payload
  const payload = { ...data, userId: user.id };
  // Nếu có trường tạm spouseOfId (MemberForm có thể gửi), chuyển sang xử lý dưới
  const spouseOfId = payload.spouseOfId ?? null;
  delete payload.spouseOfId;

  // parentId: nếu là chuỗi hoặc empty, chuyển null
  if (payload.parentId === "" || payload.parentId === undefined) payload.parentId = null;
  if (typeof payload.parentId === "string") payload.parentId = Number(payload.parentId);

  try {
    if (isNew) {
      // 1) tạo thành viên mới
      const res = await api.post("/members", payload);
      const newId = res.data.id;

      // 2) nếu form muốn liên kết vợ/chồng (spouseOfId) -> cập nhật 2 chiều
      if (spouseOfId) {
        // cập nhật created.spouseId = spouseOfId
        await api.patch(`/members/${newId}`, { spouseId: Number(spouseOfId) });
        // cập nhật đối tượng kia.spouseId = newId
        await api.patch(`/members/${spouseOfId}`, { spouseId: newId });
      }

      // nếu form gửi trực tiếp spouseId (còn trường hợp reference) -> đảm bảo đối phương cũng được patch
      if (payload.spouseId) {
        const other = Number(payload.spouseId);
        await api.patch(`/members/${other}`, { spouseId: newId });
      }

      await fetchMembers();
      setSelected(null);
      setMode(null);
      return res.data;
    } else {
      // cập nhật
      await api.put(`/members/${data.id}`, payload);
      // nếu cập nhật có spouseId, đảm bảo bên kia nối lại (cẩn trọng: xóa liên kết cũ nếu thay đổi)
      if (payload.spouseId) {
        const other = Number(payload.spouseId);
        // đảm bảo other có spouseId = data.id
        await api.patch(`/members/${other}`, { spouseId: data.id });
      }
      await fetchMembers();
      setSelected(null);
      setMode(null);
    }
  } catch (err) {
    console.error("handleSave error", err);
    alert("Lỗi khi lưu thành viên. Xem console.");
  }
};


  const handleDelete = async (member) => {
    if (!member) return alert("Chọn thành viên để xóa");
    if (!window.confirm(`Bạn có chắc chắn muốn xóa ${member.fullName}?`)) return;
    await api.delete(`/members/${member.id}`);
    await fetchMembers();
    setSelected(null);
    setMode(null);
  };

  const handleRestore = async (member) => {
    if (!member) return alert("Chọn thành viên để phục hồi");
    await api.patch(`/members/${member.id}`, { deleted: false });
    await fetchMembers();
    setMode(null);
  };

  const handleMove = async (memberId, newParentId) => {
    await api.patch(`/members/${memberId}`, {
      parentId: newParentId === "" ? null : Number(newParentId),
    });
    await fetchMembers();
    setMode(null);
  };

  const handleCreateRootPair = async (dataMale, dataFemale) => {
    if (!user?.id) return alert("Chưa xác định user");
    const malePayload = { ...dataMale, userId: user.id, parentId: null };
    const femalePayload = { ...dataFemale, userId: user.id, parentId: null };
  
    const resMale = await api.post("/members", malePayload);
    const maleId = resMale.data.id;
  
    const resFemale = await api.post("/members", { ...femalePayload, spouseId: maleId });
    const femaleId = resFemale.data.id;
  
    await api.patch(`/members/${maleId}`, { spouseId: femaleId });
  
    await fetchMembers();
    setMode(null);
    const after = (await api.get(`/members?userId=${user.id}`)).data || [];
    const newSel = after.find((m) => m.id === maleId) || null;
    setSelected(newSel);
  };
  

  // =============================
  // JSX
  // =============================
  return (
    <div className="my-tree">
      <div className="my-tree__container">
        <aside className="my-tree__aside">
          <LeftMenu
            onMode={handleMode}
            selected={selected}
            membersCount={members.length}
            onDelete={() => handleDelete(selected)}
            onRestore={() => handleRestore(selected)}
          />
        </aside>

        <main className="my-tree__main">
          <section className="my-tree__leftcol">
            <h3 className="my-tree__section-title">Danh sách thành viên</h3>
            <MemberList members={members} onSelect={handleSelect} selected={selected} />
          </section>

          <section className="my-tree__rightcol">
            {/* nếu cây rỗng -> bắt tạo cặp gốc */}
            {!mode && members.length === 0 && (
              <div className="my-tree__placeholder my-tree__card">
                <h4>🌳 Bắt đầu cây gia phả</h4>
                <p>Hiện chưa có thành viên nào — bạn cần tạo <b>hai người gốc</b> (Nam + Nữ).</p>
                <button className="btn" onClick={() => setMode("add-root-pair")}>
                  ➕ Thêm Cặp Gốc (Nam & Nữ)
                </button>
              </div>
            )}

            {/* form tạo cặp gốc */}
            {mode === "add-root-pair" && (
              <div className="my-tree__card">
                <h4>Thêm cặp gốc (Nam & Nữ)</h4>
                <RootPairForm
                  onCancel={() => setMode(null)}
                  onCreate={(maleData, femaleData) => handleCreateRootPair(maleData, femaleData)}
                />
              </div>
            )}

            {/* thêm 1 người (bình thường) */}
            {mode === "add" && (
              <MemberForm onSave={(d) => handleSave(d, true)} onCancel={() => setMode(null)} reference={selected} />
            )}

            {mode === "update" && selected && (
              <MemberForm key={selected.id} member={selected} onSave={(d) => handleSave(d, false)} onCancel={() => setMode(null)} />
            )}

            {mode === "move" && selected && (
              <div className="my-tree__card">
                <h4>Di chuyển: {selected.fullName}</h4>
                <p>Chọn cha/mẹ mới:</p>
                <select className="my-tree__select" defaultValue={selected.parentId ?? ""} onChange={(e)=> handleMove(selected.id, e.target.value)}>
                  <option value="">Không có (lên gốc)</option>
                  {members.filter(m=>m.id !== selected.id).map(m=> <option key={m.id} value={m.id}>{m.fullName} ({m.year})</option>)}
                </select>
                <div style={{marginTop:12}}>
                  <button className="btn" onClick={()=> setMode(null)}>Đóng</button>
                </div>
              </div>
            )}

            {mode === "restore" && (
              <div className="my-tree__card">
                <h4>Thành viên đã xóa</h4>
                <ul>
                  {members.filter(m=>m.deleted).length === 0 && <li>Không có thành viên bị xóa.</li>}
                  {members.filter(m=>m.deleted).map(m => (
                    <li key={m.id}>{m.fullName} ({m.year}) <button className="btn btn--small" onClick={()=> handleRestore(m)}>Phục hồi</button></li>
                  ))}
                </ul>
              </div>
            )}

            {mode === "details" && selected && (
              <MemberDetails member={selected} members={members} onClose={() => setMode(null)} />
            )}

            {mode === "viewGen" && (
              <div className="my-tree__card">
                <h4>Sơ đồ gia phả</h4>
                <TreeChart members={members.filter(m=>!m.deleted)} />
                <div style={{marginTop:12}}><button className="btn" onClick={()=> setMode(null)}>Đóng</button></div>
              </div>
            )}

            {/* mặc định nếu có dữ liệu */}
            {!mode && members.length > 0 && (
              <div className="my-tree__placeholder">
                <p>Chọn hành động từ menu hoặc chọn thành viên ở cột trái để bắt đầu.</p>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
