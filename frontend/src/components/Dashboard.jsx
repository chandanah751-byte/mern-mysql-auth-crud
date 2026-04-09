import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getItems, createItem, updateItem, deleteItem } from "../api/itemApi";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ title: "", description: "", status: "pending" });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editData, setEditData] = useState({ title: "", description: "", status: "" });
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await getItems();
      const data = res.data;
      setItems(Array.isArray(data) ? data : data.items || data.data || []);
    } catch (err) {
      setError("Failed to fetch items.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => { logout(); navigate("/login"); };

  const total = items.length;
  const active = items.filter((i) => i.status === "active").length;
  const pending = items.filter((i) => i.status === "pending").length;
  const completed = items.filter((i) => i.status === "completed").length;

  const handleAddItem = async (e) => {
    e.preventDefault();
    setFormError(""); setFormSuccess("");
    if (!formData.title.trim()) return setFormError("Title is required");
    if (formData.title.trim().length < 3) return setFormError("Title must be at least 3 characters");
    setFormLoading(true);
    try {
      await createItem(formData);
      setFormData({ title: "", description: "", status: "pending" });
      setFormSuccess("Item added successfully!");
      fetchItems();
      setTimeout(() => setFormSuccess(""), 3000);
    } catch (err) {
      setFormError(err.response?.data?.message || "Failed to add item");
    } finally {
      setFormLoading(false);
    }
  };

  const handleEditClick = (item) => {
    setEditingItem(item.id);
    setEditData({ title: item.title, description: item.description, status: item.status });
    setEditError(""); setEditSuccess("");
  };

  const handleEditSave = async (id) => {
    setEditError("");
    if (!editData.title.trim()) return setEditError("Title is required");
    if (editData.title.trim().length < 3) return setEditError("Title must be at least 3 characters");
    try {
      await updateItem(id, editData);
      setEditingItem(null);
      setEditSuccess("Item updated successfully!");
      fetchItems();
      setTimeout(() => setEditSuccess(""), 3000);
    } catch (err) {
      setEditError(err.response?.data?.message || "Failed to update item");
    }
  };

  const handleDeleteConfirm = async () => {
    setDeleteLoading(true);
    try {
      await deleteItem(deleteId);
      setDeleteId(null);
      setDeleteSuccess("Item deleted successfully!");
      fetchItems();
      setTimeout(() => setDeleteSuccess(""), 3000);
    } catch (err) {
      alert("Failed to delete item");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const item = items.find((i) => i.id === id);
      await updateItem(id, { title: item.title, description: item.description, status });
      fetchItems();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const statusBadge = (status) => {
    if (status === "active") return { background: "#0a2a1a", color: "#4ade80", border: "0.5px solid #14532d" };
    if (status === "pending") return { background: "#2a2010", color: "#fbbf24", border: "0.5px solid #78350f" };
    if (status === "completed") return { background: "#1a1a3a", color: "#a78bfa", border: "0.5px solid #3c3489" };
    return { background: "#1a1a2a", color: "#9898b8", border: "0.5px solid #2a2a3a" };
  };

  const inputStyle = {
    width: "100%", background: "#0f0f13", border: "0.5px solid #2a2a3a",
    borderRadius: "10px", padding: "10px 12px", color: "#e8e8ff",
    fontSize: "14px", fontFamily: "'Sora', sans-serif", outline: "none", boxSizing: "border-box",
  };

  const selectStyle = {
    background: "#0f0f13", border: "0.5px solid #2a2a3a", borderRadius: "8px",
    padding: "6px 10px", color: "#e8e8ff", fontSize: "12px",
    fontFamily: "'Sora', sans-serif", outline: "none", cursor: "pointer",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f13", fontFamily: "'Sora', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600&display=swap" rel="stylesheet" />

      {/* Navbar */}
      <nav style={{ background: "#16161f", borderBottom: "0.5px solid #2a2a3a", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span style={{ color: "#f1f0ff", fontSize: "16px", fontWeight: "600" }}>Dashboard</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#0f0f13", border: "0.5px solid #2a2a3a", borderRadius: "10px", padding: "6px 12px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            <span style={{ color: "#9898b8", fontSize: "13px" }}>{user?.name || "User"}</span>
          </div>
          <button
            onClick={handleLogout}
            style={{ background: "#2a1020", border: "0.5px solid #7f1d1d", borderRadius: "10px", padding: "6px 14px", color: "#f87171", fontSize: "13px", fontWeight: "500", fontFamily: "'Sora', sans-serif", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Alerts */}
        {deleteSuccess && (
          <div style={{ background: "#0a2a1a", border: "0.5px solid #14532d", borderRadius: "10px", padding: "10px 14px", color: "#4ade80", fontSize: "13px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            {deleteSuccess}
          </div>
        )}
        {editSuccess && (
          <div style={{ background: "#0a2a1a", border: "0.5px solid #14532d", borderRadius: "10px", padding: "10px 14px", color: "#4ade80", fontSize: "13px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            {editSuccess}
          </div>
        )}
        {error && (
          <div style={{ background: "#2a1020", border: "0.5px solid #7f1d1d", borderRadius: "10px", padding: "10px 14px", color: "#f87171", fontSize: "13px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {error}
          </div>
        )}

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
          {[
            { label: "Total Items", value: total, color: "#7c3aed", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg> },
            { label: "Active", value: active, color: "#16a34a", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
            { label: "Pending", value: pending, color: "#d97706", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> },
            { label: "Completed", value: completed, color: "#a855f7", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "#16161f", border: "0.5px solid #2a2a3a", borderRadius: "16px", padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: "44px", height: "44px", background: `${stat.color}22`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", color: stat.color, flexShrink: 0 }}>
                {stat.icon}
              </div>
              <div>
                <p style={{ color: "#6b6b8a", fontSize: "12px", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.04em" }}>{stat.label}</p>
                <p style={{ color: "#f1f0ff", fontSize: "26px", fontWeight: "600", margin: 0 }}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Add Item Form */}
        <div style={{ background: "#16161f", border: "0.5px solid #2a2a3a", borderRadius: "16px", padding: "1.5rem", marginBottom: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.25rem" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            <h2 style={{ color: "#f1f0ff", fontSize: "15px", fontWeight: "600", margin: 0 }}>Add New Item</h2>
          </div>

          {formError && (
            <div style={{ background: "#2a1020", border: "0.5px solid #7f1d1d", borderRadius: "10px", padding: "10px 14px", color: "#f87171", fontSize: "13px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {formError}
            </div>
          )}
          {formSuccess && (
            <div style={{ background: "#0a2a1a", border: "0.5px solid #14532d", borderRadius: "10px", padding: "10px 14px", color: "#4ade80", fontSize: "13px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
              {formSuccess}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              style={inputStyle}
            />
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              style={{ ...inputStyle, padding: "10px 12px" }}
            >
              <option value="pending">Pending</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <textarea
            placeholder="Description (optional)"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={2}
            style={{ ...inputStyle, marginBottom: "1rem", resize: "none" }}
          />
          <button
            onClick={handleAddItem}
            disabled={formLoading}
            style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "10px", padding: "10px 20px", color: "#fff", fontSize: "14px", fontWeight: "600", fontFamily: "'Sora', sans-serif", cursor: formLoading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "8px", opacity: formLoading ? 0.7 : 1 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            {formLoading ? "Adding..." : "Add Item"}
          </button>
        </div>

        {/* Edit Error */}
        {editError && (
          <div style={{ background: "#2a1020", border: "0.5px solid #7f1d1d", borderRadius: "10px", padding: "10px 14px", color: "#f87171", fontSize: "13px", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            {editError}
          </div>
        )}

        {/* Items Table */}
        <div style={{ background: "#16161f", border: "0.5px solid #2a2a3a", borderRadius: "16px", padding: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.25rem" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
            <h2 style={{ color: "#f1f0ff", fontSize: "15px", fontWeight: "600", margin: 0 }}>My Items</h2>
          </div>

          {loading ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "3rem" }}>
              <div style={{ width: "36px", height: "36px", border: "3px solid #2a2a3a", borderTop: "3px solid #a855f7", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem", color: "#4a4a6a" }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: "0.75rem" }}>
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
              </svg>
              <p style={{ margin: 0, fontSize: "14px" }}>No items yet. Add one above!</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                <thead>
                  <tr style={{ borderBottom: "0.5px solid #2a2a3a" }}>
                    {["#", "Title", "Description", "Status", "Actions"].map((h) => (
                      <th key={h} style={{ padding: "10px 12px", color: "#6b6b8a", fontWeight: "500", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.04em", textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={item.id} style={{ borderBottom: "0.5px solid #1e1e2a" }}>
                      <td style={{ padding: "12px", color: "#4a4a6a", fontSize: "13px" }}>{index + 1}</td>

                      {/* Title */}
                      <td style={{ padding: "12px", color: "#e8e8ff", fontWeight: "500" }}>
                        {editingItem === item.id ? (
                          <input value={editData.title} onChange={(e) => setEditData({ ...editData, title: e.target.value })} style={{ ...inputStyle, padding: "6px 10px", fontSize: "13px" }} />
                        ) : item.title}
                      </td>

                      {/* Description */}
                      <td style={{ padding: "12px", color: "#9898b8", fontSize: "13px", maxWidth: "200px" }}>
                        {editingItem === item.id ? (
                          <input value={editData.description} onChange={(e) => setEditData({ ...editData, description: e.target.value })} style={{ ...inputStyle, padding: "6px 10px", fontSize: "13px" }} />
                        ) : item.description}
                      </td>

                      {/* Status */}
                      <td style={{ padding: "12px" }}>
                        {editingItem === item.id ? (
                          <select value={editData.status} onChange={(e) => setEditData({ ...editData, status: e.target.value })} style={selectStyle}>
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                          </select>
                        ) : (
                          <select
                            value={item.status}
                            onChange={(e) => handleStatusChange(item.id, e.target.value)}
                            style={{ ...selectStyle, ...statusBadge(item.status), borderRadius: "20px", padding: "4px 10px" }}
                          >
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="completed">Completed</option>
                          </select>
                        )}
                      </td>

                      {/* Actions */}
                      <td style={{ padding: "12px" }}>
                        <div style={{ display: "flex", gap: "8px" }}>
                          {editingItem === item.id ? (
                            <>
                              <button onClick={() => handleEditSave(item.id)} style={{ background: "#0a2a1a", border: "0.5px solid #14532d", borderRadius: "8px", padding: "5px 12px", color: "#4ade80", fontSize: "12px", fontFamily: "'Sora', sans-serif", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                Save
                              </button>
                              <button onClick={() => setEditingItem(null)} style={{ background: "#1e1e2a", border: "0.5px solid #2a2a3a", borderRadius: "8px", padding: "5px 12px", color: "#9898b8", fontSize: "12px", fontFamily: "'Sora', sans-serif", cursor: "pointer" }}>
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button onClick={() => handleEditClick(item)} style={{ background: "#1e1a2a", border: "0.5px solid #3c3489", borderRadius: "8px", padding: "5px 12px", color: "#a78bfa", fontSize: "12px", fontFamily: "'Sora', sans-serif", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                                Edit
                              </button>
                              <button onClick={() => setDeleteId(item.id)} style={{ background: "#2a1020", border: "0.5px solid #7f1d1d", borderRadius: "8px", padding: "5px 12px", color: "#f87171", fontSize: "12px", fontFamily: "'Sora', sans-serif", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: "1rem" }}>
          <div style={{ background: "#16161f", border: "0.5px solid #2a2a3a", borderRadius: "20px", padding: "2rem", width: "100%", maxWidth: "380px" }}>
            <div style={{ width: "44px", height: "44px", background: "#2a1020", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f87171" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
              </svg>
            </div>
            <h3 style={{ color: "#f1f0ff", fontSize: "17px", fontWeight: "600", margin: "0 0 8px" }}>Delete item?</h3>
            <p style={{ color: "#6b6b8a", fontSize: "13px", margin: "0 0 1.5rem" }}>This action cannot be undone. The item will be permanently removed.</p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button onClick={() => setDeleteId(null)} style={{ background: "#1e1e2a", border: "0.5px solid #2a2a3a", borderRadius: "10px", padding: "8px 16px", color: "#9898b8", fontSize: "13px", fontFamily: "'Sora', sans-serif", cursor: "pointer" }}>
                Cancel
              </button>
              <button onClick={handleDeleteConfirm} disabled={deleteLoading} style={{ background: "#2a1020", border: "0.5px solid #7f1d1d", borderRadius: "10px", padding: "8px 16px", color: "#f87171", fontSize: "13px", fontFamily: "'Sora', sans-serif", cursor: deleteLoading ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: "6px", opacity: deleteLoading ? 0.7 : 1 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                {deleteLoading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;