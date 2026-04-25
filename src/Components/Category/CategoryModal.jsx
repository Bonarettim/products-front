import { useEffect, useState } from "react";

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
    marginBottom: 15,
  };
  
  const formRow = {
    display: "flex",
    gap: 5,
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

export default function CategoryModal({ isOpen, onClose, onSave, category }) {
  const [name, setName] = useState("");

  const resetForm = () => setName("");

  useEffect(() => {
    if (!isOpen) return;
  
    if (category) {
      setName(category.name || "");
    } else {
      resetForm();
    }
  }, [isOpen, category]);

  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2>{category ? "Editar Categoria" : "Nova Categoria"}</h2>

        <div style={formGroup}>
          <label>Nome</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div style={{ marginTop: 20, textAlign: "right" }}>
          <button onClick={onClose} style={btnCancel}>
            Cancelar
          </button>

          <button onClick={() => onSave({ name })} style={btnSave}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}