import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          {/* אפשר להוסיף כאן דף עגלה בהמשך */}
          <Route path="/cart" element={<div style={{padding: '50px', textAlign: 'center'}}>העגלה שלך ריקה כרגע 🎧</div>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;