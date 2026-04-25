export default function CategoryCard({ category, onEdit, onDelete }) {
    return (
      <div
        style={{
          background: "#1e1e2f",
          borderRadius: 12,
          padding: 20,
          marginBottom: 15,
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h3>{category.name}</h3>
  
        <div style={{ marginTop: 10 }}>
          <button
            onClick={() => onEdit(category)}
            style={{
              background: "#f59e0b",
              border: "none",
              padding: "6px 12px",
              borderRadius: 6,
              marginRight: 8,
              color: "#fff",
            }}
          >
            Editar
          </button>
  
          <button
            onClick={() => onDelete(category.id)}
            style={{
              background: "#ef4444",
              border: "none",
              padding: "6px 12px",
              borderRadius: 6,
              color: "#fff",
            }}
          >
            Deletar
          </button>
        </div>
      </div>
    );
  }