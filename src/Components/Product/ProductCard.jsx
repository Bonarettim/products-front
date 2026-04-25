export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div
      style={{
        background: "#1e1e2f",
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      }}
    >
      <h3>{product.name}</h3>

      <p>
        <strong>Preço:</strong> R$ {product.price.toFixed(2)}
      </p>
      <p>
        <strong>Estoque:</strong> {product.stock}
      </p>
      <p>
        <strong>Categoria:</strong> {product.category?.name}
      </p>

      <button
        onClick={() => onEdit(product)}
        style={{
          marginTop: 10,
          marginRight: 10,
          padding: "6px 12px",
          borderRadius: 6,
          border: "none",
          background: "#f59e0b",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Editar
      </button>
      <button
        onClick={() => onDelete(product.id)}
        style={{
          background: "#ef4444",
          color: "#fff",
          border: "none",
          padding: "6px 12px",
          borderRadius: 6,
          cursor: "pointer",
          marginTop: 10,
        }}
      >
        Deletar
      </button>
    </div>
  );
}
