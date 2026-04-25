import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Products from "./pages/Products";
import Categories from "./pages/Categories";

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", background: "#111", color: "#fff" }}>
        
        {/* NAVBAR */}
        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 20,
            padding: 20,
            borderBottom: "1px solid #222",
            marginBottom: 20,
          }}
        >
          <NavLink
            to="/"
            style={({ isActive }) => ({
              padding: "10px 20px",
              borderRadius: 8,
              textDecoration: "none",
              background: isActive ? "#646cff" : "#222",
              color: "#fff",
            })}
          >
            Produtos
          </NavLink>

          <NavLink
            to="/categories"
            style={({ isActive }) => ({
              padding: "10px 20px",
              borderRadius: 8,
              textDecoration: "none",
              background: isActive ? "#646cff" : "#222",
              color: "#fff",
            })}
          >
            Categorias
          </NavLink>
        </nav>

        {/* ROTAS */}
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/categories" element={<Categories />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;