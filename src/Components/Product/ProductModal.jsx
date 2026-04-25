import { useEffect, useState } from "react";
import { api } from "../../services/ProductsApi";

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalStyle = {
  background: "#1e1e2f",
  padding: 30,
  borderRadius: 12,
  width: 400,
  color: "#fff",
};

const formGroup = {
  display: "flex",
  flexDirection: "column",
  marginBottom: 20, // 🔥 antes era 15 (ou menos)
};

const formRow = {
  display: "flex",
  gap: 15, // 🔥 aumenta aqui
  marginBottom: 20, // 🔥 ESSENCIAL
};

const formGroupHalf = {
  display: "flex",
  flexDirection: "column",
  flex: 1,
};

const btnSave = {
  background: "#22c55e",
  color: "#fff",
  border: "none",
  padding: "8px 16px",
  borderRadius: 6,
  marginLeft: 10,
  cursor: "pointer",
};

const btnCancel = {
  background: "#444",
  color: "#fff",
  border: "none",
  padding: "8px 16px",
  borderRadius: 6,
  cursor: "pointer",
};

export default function ProductModal({ isOpen, onClose, onSave, product }) {
  const [categories, setCategories] = useState([]);

  const initialForm = {
    name: "",
    price: "",
    stock: "",
    sku: "",
    categoryId: "",
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await api.get("/categories?page=1&pageSize=100");
        setCategories(res.data.data || res.data || []);
      } catch (err) {
        console.error("Erro ao carregar categorias", err);
      }
    };

    loadCategories();
  }, []);

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (!isOpen) return;

    setForm(
      product
        ? {
            name: product.name || "",
            price: product.price || "",
            stock: product.stock || "",
            sku: product.sku || "",
            categoryId: product.categoryId || "",
          }
        : initialForm
    );
  }, [product, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      sku: form.sku,
      categoryId: Number(form.categoryId),
    });
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2 style={{ marginBottom: 20 }}>
          {product ? "Editar Produto" : "Novo Produto"}
        </h2>

        <div style={formGroup}>
          <label>Nome</label>
          <input name="name" value={form.name} onChange={handleChange} />
        </div>

        <div style={formRow}>
          <div style={formGroupHalf}>
            <label style={{ marginBottom: 5 }}>Preço</label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              style={{ width: "100%" }}
            />
          </div>

          <div style={formGroupHalf}>
            <label style={{ marginBottom: 5 }}>Estoque</label>
            <input
              name="stock"
              type="number"
              value={form.stock}
              onChange={handleChange}
              style={{ width: "100%" }}
            />
          </div>
        </div>

        <div style={formGroup}>
          <label>SKU</label>
          <input name="sku" value={form.sku} onChange={handleChange} />
        </div>

        <div style={formGroup}>
          <label>Categoria</label>
          <select
            name="categoryId"
            value={form.categoryId}
            onChange={handleChange}
          >
            {!form.categoryId && (
              <option value="">Selecione uma categoria</option>
            )}

            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: 20, textAlign: "right" }}>
          <button onClick={onClose} style={btnCancel}>
            Cancelar
          </button>

          <button onClick={handleSubmit} style={btnSave}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}
