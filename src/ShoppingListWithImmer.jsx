import React, { useState, useEffect } from "react";
import { useImmer } from "use-immer";

const ShoppingListWithImmer = () => {
  const [shoppingList, updateShoppingList] = useImmer(() => {
    const saved = localStorage.getItem("shoppingList");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    name: "",
    quantity: "",
    category: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Required";
        if (value.length > 30) return "Max 30 chars";
        if (/\d/.test(value)) return "No numbers";
        return "";

      case "quantity":
        if (!value) return "Required";
        if (!/^\d+$/.test(value)) return "Numbers only";
        if (value.length > 10) return "Too long";
        return "";

      case "category":
        if (!value.trim()) return "Required";
        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const isValid = () => {
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addItem = () => {
    if (!isValid()) return;

    updateShoppingList((draft) => {
      draft.push({
        id: Date.now(),
        name: form.name,
        quantity: Number(form.quantity),
        details: {
          category: form.category,
          notes: form.notes,
        },
      });
    });

    setForm({ name: "", quantity: "", category: "", notes: "" });
    setErrors({});
    setToast("Item added!");
  };

  const removeItem = (id) => {
    updateShoppingList((draft) => {
      const index = draft.findIndex((item) => item.id === id);
      if (index !== -1) draft.splice(index, 1);
    });
  };

  const startEdit = (item) => {
    setForm({
      name: item.name,
      quantity: item.quantity.toString(),
      category: item.details.category,
      notes: item.details.notes,
    });
    setEditingId(item.id);
  };

  const saveEdit = () => {
    if (!isValid()) return;

    updateShoppingList((draft) => {
      const item = draft.find((i) => i.id === editingId);
      if (item) {
        item.name = form.name;
        item.quantity = Number(form.quantity);
        item.details.category = form.category;
        item.details.notes = form.notes;
      }
    });

    setEditingId(null);
    setForm({ name: "", quantity: "", category: "", notes: "" });
    setToast("Item updated!");
  };

  useEffect(() => {
    localStorage.setItem("shoppingList", JSON.stringify(shoppingList));
  }, [shoppingList]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2000);
    return () => clearTimeout(timer);
  }, [toast]);

  const sortedList = [...shoppingList].sort((a, b) => {
    const catA = a.details.category.toLowerCase();
    const catB = b.details.category.toLowerCase();

    if (catA < catB) return sortOrder === "asc" ? -1 : 1;
    if (catA > catB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Shopping List</h1>

      {toast && <div style={styles.toast}>{toast}</div>}

      <div style={styles.card}>
        <h3>Add Item</h3>

        <div style={styles.inputGroup}>
          <input
            name="name"
            placeholder="Item Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />
          <span style={styles.error}>{errors.name}</span>
        </div>

        <div style={styles.inputGroup}>
          <input
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            style={styles.input}
          />
          <span style={styles.error}>{errors.quantity}</span>
        </div>

        <div style={styles.inputGroup}>
          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            style={styles.input}
          />
          <span style={styles.error}>{errors.category}</span>
        </div>

        <input
          name="notes"
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={handleChange}
          style={styles.input}
        />

        <button
          onClick={editingId ? saveEdit : addItem}
          style={styles.addButton}
          disabled={Object.values(errors).some(Boolean)}
        >
          {editingId ? "Save Changes" : "Add Item"}
        </button>
      </div>

      <button
        onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
        style={styles.sortButton}
      >
        Sort by Category ({sortOrder === "asc" ? "A-Z" : "Z-A"})
      </button>

      <div style={styles.listContainer}>
        {shoppingList.length === 0 && (
          <div style={styles.empty}>No items yet</div>
        )}

        {sortedList.map((item) => (
          <div key={item.id} style={styles.itemCard}>
            <div style={styles.itemContent}>
              <div style={styles.itemHeader}>
                <strong style={{ color: "#000", fontWeight: "700", fontSize: "18px" }}>{item.name}</strong>
                <span style={styles.qtyBadge}>Qty: {item.quantity}</span>
              </div>

              <div style={styles.divider}></div>

              <div style={styles.itemMeta}>
                <span>{item.details.category}</span>
                {item.details.notes && (
                  <span style={styles.notes}>{item.details.notes}</span>
                )}
              </div>
            </div>

            <div style={styles.actions}>
              <button onClick={() => startEdit(item)} style={styles.editButton}>
                ✏️
              </button>
              <button onClick={() => removeItem(item.id)} style={styles.deleteButton}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #e0f2fe, #f0f8ff)",
    padding: "25px",
    borderRadius: "14px",
  },
  title: {
    textAlign: "center",
    color: "#1e3a5f",
    marginBottom: "20px",
  },
  card: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    marginBottom: "20px",
  },
  inputGroup: {
    marginBottom: "12px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "4px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
  },
  error: {
    color: "#e11d48",
    fontSize: "12px",
  },
  toast: {
    background: "#38bdf8",
    color: "#003049",
    padding: "10px",
    textAlign: "center",
    borderRadius: "8px",
    marginBottom: "12px",
  },
  addButton: {
    marginTop: "12px",
    padding: "12px",
    width: "100%",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  sortButton: {
    marginBottom: "10px",
    padding: "10px",
    width: "100%",
    background: "#0ea5e9",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  itemCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px",
    background: "#ffffff",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  itemContent: {
    flex: 1,
    paddingRight: "10px",
  },
  itemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  qtyBadge: {
    background: "#dbeafe",
    color: "#1e40af",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
  },
  itemMeta: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "6px",
    fontSize: "14px",
    color: "#475569",
  },
  notes: {
    fontStyle: "italic",
    color: "#64748b",
  },
  actions: {
    display: "flex",
    gap: "6px",
  },
  editButton: {
    background: "#60a5fa",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteButton: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  divider: {
    height: "1px",
    background: "#e2e8f0",
    margin: "6px 0",
  },
  empty: {
    textAlign: "center",
    padding: "25px",
    color: "#64748b",
    background: "#ffffff",
    borderRadius: "10px",
  },
};

export default ShoppingListWithImmer;