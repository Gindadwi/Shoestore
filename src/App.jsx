import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/navbar";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import CardPost from "./components/ProductCard";
import CategoryPria from "./pages/CategoriPria";
import CategoryWanita from "./pages/CategoriWanita";
import SuccessNotif from "./pages/Success";
import Footer from "./components/footer";
import Profil from "./pages/profil";
import PesananSaya from "./pages/PesananSaya";

// 1. Buat komponen pembungkus konten
function AppContent() {
  const location = useLocation();

  // Variabel ini HARUS ada di sini
  const hideNavbarPaths = ["/login", "/register", "/Card"];

  // Logika pengecekan
  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);
  const shouldShowFooter = !hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {/* Jika true, munculkan Navbar */}
      {shouldShowNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        // Di AppContent dalam App.jsx
        <Route path="/order-status" element={<Success />} />
        <Route path="/Card" element={<CardPost />} />
        <Route path="/pria" element={<CategoryPria />} />
        <Route path="/wanita" element={<CategoryWanita />} />
        <Route path="/success" element={<SuccessNotif />} />
        <Route path="/profile" element={<Profil />} />
        <Route path="/pesananSaya" element={<PesananSaya />} />
      </Routes>

      {shouldShowFooter && <Footer />}
    </>
  );
}

// 2. Main App Component
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
