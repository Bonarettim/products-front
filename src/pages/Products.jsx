import { useEffect, useState } from "react";
import { api } from "../services/ProductsApi";
import ProductCard from "../Components/Product/ProductCard";
import ProductModal from "../Components/Product/ProductModal";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");

  const pageSize = 5;

  const totalPages = Math.ceil(total / pageSize);

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  useEffect(() => {
    loadProducts();
  }, [page, search]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get(
        `/products?page=${page}&pageSize=${pageSize}&search=${search}`
      );
      setProducts(res.data.data);

      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar produtos");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleSave = async (data) => {
    try {
      if (selectedProduct) {
        await api.put(`/products/${selectedProduct.id}`, data);
      } else {
        await api.post("/products", data);
      }

      setIsModalOpen(false);
      loadProducts();
    } catch (err) {
      console.log(err);

      debugger;
      const message =
        err.response?.data?.message ||
        err.response?.data.errors.SKU ||
        "Erro ao salvar produto";

      alert(message);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Tem certeza que deseja excluir?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${id}`);
      loadProducts(); // recarrega lista
    } catch (err) {
      console.error(err);
      alert("Erro ao deletar");
    }
  };

  return (
    <div
      style={{
        maxWidth: 900,
        margin: "40px auto",
        color: "#fff",
      }}
    >
      <h1 style={{ textAlign: "center" }}>Produtos</h1>

      <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
        <input
          placeholder="Buscar produto..."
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
            setPage(1); // importante!
            loadProducts();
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

      {/* BOTÃO CRIAR */}
      <div style={{ textAlign: "right", marginBottom: 20 }}>
        <button
          onClick={handleCreate}
          style={{
            padding: "10px 20px",
            borderRadius: 8,
            border: "none",
            background: "#22c55e",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          + Novo Produto
        </button>
      </div>

      {/* LOADING */}
      {loading && <p>Carregando...</p>}

      {/* EMPTY */}
      {!loading && products.length === 0 && <p>Nenhum produto encontrado</p>}

      {/* LISTA */}
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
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

      {/* MODAL */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        product={selectedProduct}
      />
    </div>
  );
}
