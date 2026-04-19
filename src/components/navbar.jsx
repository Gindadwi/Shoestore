import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  LogOut,
  Store,
  ChevronDown,
  Package,
  Home,
  Menu, // Tambahkan icon Menu
  X, // Tambahkan icon Close
  UserCog,
  ShoppingBag,
  User,
} from "lucide-react";
import API from "../services/api";
import { motion, AnimatePresence } from "framer-motion";
import { jwtDecode } from "jwt-decode";
import { div } from "framer-motion/client";

export default function Navbar() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State untuk mobile menu
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [users, setUsers] = useState([]);

  const fetchCart = async () => {
    const currentToken = localStorage.getItem("token");
    if (!currentToken) return;
    try {
      const res = await API.get("/cart");
      if (res.data && res.data.CartItems) {
        const total = res.data.CartItems.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        setCartCount(total);
      }
    } catch (error) {
      console.error("Gagal ambil data keranjang:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    }
  };

  const fetchUser = async () => {
    try {
      const currentToken = localStorage.getItem("token"); // Ambil token terbaru
      if (!currentToken) return; // Jika tidak ada token, jangan jalankan fetch

      const decoded = jwtDecode(token);
      const res = await API.get(`/users/${decoded.id}`);
      setUsers(res.data);
    } catch (error) {
      console.log("Gagal mengambil data user:", error);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchCart();
    window.addEventListener("cartUpdated", fetchCart);
    window.addEventListener("authChanged", () => {
      setToken(localStorage.getItem("token"));
      fetchCart();
    });

    return () => {
      window.removeEventListener("cartUpdated", fetchCart);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setIsMenuOpen(false);
    navigate("/");
  };

  return (
    <nav className="bg-white sticky top-0 z-[100] shadow-sm font-outfit">
      <div className="max-w-[1280px] mx-auto p-4 flex justify-between items-center">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 group z-[110]">
          <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <Store className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black text-gray-800">
            Shoe<span className="text-blue-600 ml-1">Store</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Beranda</span>
          </Link>

          <div className="relative group cursor-pointer">
            <button className="flex items-center gap-2 text-gray-600 group-hover:text-blue-600 transition-colors">
              Kategori
              <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute top-full -left-4 w-48 bg-white shadow-2xl rounded-2xl py-3 border border-gray-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <Link
                to="/kategori/anak"
                className="block px-5 py-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              >
                Sepatu Anak
              </Link>
              <Link
                to="/wanita"
                className="block px-5 py-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              >
                Sepatu Wanita
              </Link>
              <Link
                to="/pria"
                className="block px-5 py-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              >
                Sepatu Pria
              </Link>
            </div>
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <Package className="w-5 h-5" />
            <span>Keranjang</span>
          </Link>

          <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>

          {/* AUTH BUTTONS DESKTOP */}
          {!token ? (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="px-5 py-2.5 font-semibold text-gray-600 hover:text-blue-600 transition-all"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 px-6 py-2.5 font-semibold text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-100 active:scale-95 transition-all"
              >
                Daftar
              </Link>
            </div>
          ) : (
            <div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <UserCog className="w-5 h-5" />
                <p>Profil</p>
              </button>
            </div>
          )}

          <AnimatePresence>
            {isModalOpen && (
              <div
                className="fixed inset-0 z-50 flex items-end justify-center"
                onClick={() => setIsModalOpen(false)} // KLIK DI SINI AKAN MENUTUP MODAL
              >
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute top-20 right-4 w-64 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 z-50 overflow-hidden"
                >
                  {/* Info User Singkat (Header Menu) */}
                  <div className="flex items-center gap-3 p-2 mb-4 border-b border-gray-50 pb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-black">
                      {/* Ambil inisial nama user */}U
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-800">
                        {users.name}
                      </p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        {users.email}
                      </p>
                    </div>
                  </div>

                  {/* Daftar Menu */}
                  <div className="space-y-1">
                    <button
                      onClick={() => navigate("/profile")}
                      className="w-full flex items-center justify-between p-3 hover:bg-blue-50 rounded-2xl group transition-all text-gray-600 hover:text-blue-600"
                    >
                      <span className="text-sm font-bold">Profil Saya</span>
                      <div className="p-2 bg-gray-50 group-hover:bg-white rounded-xl shadow-sm transition-all">
                        {/* Ganti dengan icon User jika ada */}
                        <User size={16} />
                      </div>
                    </button>

                    <button
                      onClick={() => navigate("/pesananSaya")}
                      className="w-full flex items-center justify-between p-3 hover:bg-blue-50 rounded-2xl group transition-all text-gray-600 hover:text-blue-600"
                    >
                      <span className="text-sm font-bold">Pesanan Saya</span>
                      <div className="p-2 bg-gray-50 group-hover:bg-white rounded-xl shadow-sm transition-all">
                        <ShoppingBag size={16} />
                      </div>
                    </button>

                    {/* Tombol Logout (Warna Merah) */}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-between p-3 hover:bg-red-50 rounded-2xl group transition-all text-gray-600 hover:text-red-600 mt-2"
                    >
                      <span className="text-sm font-bold">Keluar</span>
                      <div className="p-2 bg-gray-50 group-hover:bg-white rounded-xl shadow-sm transition-all">
                        <LogOut className="w-4 h-4" />
                      </div>
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-2 md:hidden">
          {token && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <UserCog className="w-8 h-8" />
            </button>
          )}

          {/* MOBILE TOGGLE BUTTON */}
          <button
            className="md:hidden p-2 text-gray-600 z-[110]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-8 h-8" />
            ) : (
              <Menu className="w-8 h-8" />
            )}
          </button>

          <AnimatePresence>
            {isModalOpen && (
              <div
                className="fixed inset-0 z-50 flex items-end justify-center"
                onClick={() => setIsModalOpen(false)} // KLIK DI SINI AKAN MENUTUP MODAL
              >
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute top-20 right-4 w-64 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 z-50 overflow-hidden"
                >
                  {/* Info User Singkat (Header Menu) */}
                  <div className="flex items-center gap-3 p-2 mb-4 border-b border-gray-50 pb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-black">
                      {/* Ambil inisial nama user */}U
                    </div>
                    <div>
                      <p className="text-sm font-black text-gray-800">
                        {users.name}
                      </p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        {users.email}
                      </p>
                    </div>
                  </div>

                  {/* Daftar Menu */}
                  <div className="space-y-1">
                    <button
                      onClick={() => navigate("/profile")}
                      className="w-full flex items-center justify-between p-3 hover:bg-blue-50 rounded-2xl group transition-all text-gray-600 hover:text-blue-600"
                    >
                      <span className="text-sm font-bold">Profil Saya</span>
                      <div className="p-2 bg-gray-50 group-hover:bg-white rounded-xl shadow-sm transition-all">
                        {/* Ganti dengan icon User jika ada */}
                        <User size={16} />
                      </div>
                    </button>

                    <button className="w-full flex items-center justify-between p-3 hover:bg-blue-50 rounded-2xl group transition-all text-gray-600 hover:text-blue-600">
                      <span className="text-sm font-bold">Pesanan Saya</span>
                      <div className="p-2 bg-gray-50 group-hover:bg-white rounded-xl shadow-sm transition-all">
                        <ShoppingBag size={16} />
                      </div>
                    </button>

                    {/* Tombol Logout (Warna Merah) */}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center justify-between p-3 hover:bg-red-50 rounded-2xl group transition-all text-gray-600 hover:text-red-600 mt-2"
                    >
                      <span className="text-sm font-bold">Keluar</span>
                      <div className="p-2 bg-gray-50 group-hover:bg-white rounded-xl shadow-sm transition-all">
                        <LogOut className="w-4 h-4" />
                      </div>
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* MOBILE MENU OVERLAY */}
        <div
          className={`fixed inset-0 bg-white z-[100] flex flex-col p-8 pt-24 transition-transform duration-500 md:hidden ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-4 text-xl font-bold text-gray-800">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-4 p-4 hover:bg-blue-50 rounded-2xl"
            >
              <Home className="w-6 h-6 text-blue-600" /> Beranda
            </Link>
            <div className="p-4 border-y border-gray-100">
              <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">
                Kategori
              </p>
              <div className="flex flex-col gap-4 pl-4">
                <Link
                  to="/kategori/anak"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-600"
                >
                  Sepatu Anak
                </Link>
                <Link
                  to="/wanita"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-600"
                >
                  Sepatu Wanita
                </Link>
                <Link
                  to="/pria"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-600"
                >
                  Sepatu Pria
                </Link>
              </div>
            </div>
            <Link
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-4 p-4 hover:bg-blue-50 rounded-2xl"
            >
              <Package className="w-6 h-6 text-blue-600" /> Pesanan Saya
            </Link>
          </div>

          <div className="mt-auto flex flex-col gap-4">
            {!token ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-4 text-center font-bold text-gray-600 border-2 border-gray-100 rounded-2xl"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full py-4 text-center font-bold text-white bg-blue-600 rounded-2xl shadow-xl"
                >
                  Daftar Sekarang
                </Link>
              </>
            ) : (
              <></>
              // <button
              //   onClick={handleLogout}
              //   className="w-full py-4 flex items-center justify-center gap-3 font-bold text-red-600 bg-red-50 rounded-2xl"
              // >
              //   <LogOut className="w-6 h-6" /> Keluar Akun
              // </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
