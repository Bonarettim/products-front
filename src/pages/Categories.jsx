import { useEffect, useState } from "react";
import { api } from "../services/ProductsApi";
import CategoryCard from "../Components/Category/CategoryCard";
import CategoryModal from "../Components/Category/CategoryModal";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const pageSize = 5;

  const totalPages = Math.ceil(total / pageSize);

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `/categories?page=${page}&pageSize=${pageSize}&search=${search}`
      );
      setCategories(res.data.data || res.data);
      setTotal(res.data.total);
    } catch (err) {
    console.error(err);
    alert("Erro ao carregar categorias");
  } finally {
    setLoading(false);
  }
  };

  useEffect(() => {
    loadCategories();
  }, [search, page]);

  const handleCreate = () => {
    setSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleEdit = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleSave = async (data) => {
    try {
      if (selectedCategory) {
        await api.put(`/categories/${selectedCategory.id}`, data);
      } else {
        await api.post("/categories", data);
      }

      setIsModalOpen(false);
      loadCategories();
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.response?.data.errors.Name ||
        "Erro ao salvar categoria";

      alert(message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza?")) return;

    await api.delete(`/categories/${id}`);
    loadCategories();
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", color: "#fff" }}>
      <h1 style={{ textAlign: "center" }}>Categorias</h1>

      <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
        <input
          placeholder="Buscar categoria..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1); // 🔥 ESSENCIAL
          }}
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #444",
            background: "#1e1e2f",
            color: "#fff",
          }}
        />

        <button
          onClick={() => {
            setPage(1);
            loadCategories();
          }}
          style={{
            padding: "10px 16px",
            borderRadius: 8,
            border: "none",
            background: "#646cff",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Buscar
        </button>
      </div>

      <div style={{ textAlign: "right", marginBottom: 20 }}>
        <button
          onClick={handleCreate}
          style={{
            background: "#22c55e",
            border: "none",
            padding: "10px 20px",
            borderRadius: 8,
            color: "#fff",
          }}
        >
          + Nova Categoria
        </button>
      </div>

      {/* LOADING */}
      {loading && <p>Carregando...</p>}

      {/* EMPTY */}
      {!loading && categories.length === 0 && <p>Nenhuma categoria encontrado</p>}

      {categories.map((c) => (
        <CategoryCard
          key={c.id}
          category={c}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}

      {/* PAGINAÇÃO */}
      <div style={{ textAlign: "center", marginTop: 30 }}>
        <button
          onClick={() => setPage((p) => p - 1)}
          disabled={page === 1}
          style={{
            padding: "8px 16px",
            marginRight: 10,
            borderRadius: 8,
            border: "none",
            background: "#444",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Anterior
        </button>

        <span style={{ margin: "0 10px" }}>Página {page}</span>

        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page * pageSize >= total}
          style={{
            padding: "8px 16px",
            marginLeft: 10,
            borderRadius: 8,
            border: "none",
            background: "#646cff",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Próxima
        </button>
      </div>

      <p style={{ marginTop: 10, color: "#aaa" }}>
        Mostrando {start}–{end} de {total} produtos
      </p>

      <p style={{ color: "#888", fontSize: 14 }}>
        Página {page} de {totalPages}
      </p>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        category={selectedCategory}
      />
    </div>
  );
}
