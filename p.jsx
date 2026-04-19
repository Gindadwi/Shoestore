import React, { useEffect, useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";
import { jwtDecode } from "jwt-decode";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  // --- 1. SEMUA STATE (TEMPAT SIMPAN DATA) ---
  const [cart, setCart] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [address, setAddress] = useState("");
  const [addressDetail, setAddressDetail] = useState("");
  const [postCode, setPostCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const IMG_URL = "http://localhost:5000/uploads/";

  // --- 2. FUNGSI AMBIL DATA (USER & KERANJANG) ---
  // 1. Fungsi khusus ambil data Keranjang
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
      // Otomatis centang semua barang di awal
      if (res.data?.CartItems) {
        setSelectedItems(res.data.CartItems.map((item) => item.id));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Fungsi khusus ambil data Profil User (Alamat)
  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return; // Keluar jika tidak ada token

      const decoded = jwtDecode(token);
      const res = await API.get(`/users/${decoded.id}`);
      const user = res.data;

      // Auto-fill form jika data ada di database
      if (user.Alamat) setAddress(user.Alamat);
      if (user.AlamatPresisi) setAddressDetail(user.AlamatPresisi);
      if (user.kodePos) setPostCode(user.kodePos);
    } catch (err) {
      console.error("Gagal mengambil profil user:", err);
    }
  };

  useEffect(() => {
    fetchCart();
    fetchUser();
  }, []);

  // --- 3. LOGIKA PERHITUNGAN & CHECKBOX ---
  const handleSelectItem = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const selectedCartItems =
    cart?.CartItems?.filter((item) => selectedItems.includes(item.id)) || [];
  const totalPrice = selectedCartItems.reduce(
    (acc, item) => acc + item.Product.price * item.quantity,
    0
  );

  // --- 4. FUNGSI BAYAR (CHECKOUT) ---
  const handleCheckout = async () => {
    if (selectedItems.length === 0)
      return Swal.fire("Opps!", "Pilih barang dulu.", "info");
    if (!address.trim())
      return Swal.fire("Alamat Kosong", "Isi alamat dulu.", "warning");

    try {
      Swal.fire({
        title: "Memproses...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });
      const res = await API.post("/orders/checkout", {
        address: `${address}, ${addressDetail} (${postCode})`,
        selectedItemIds: selectedItems,
      });
      window.location.href = `https://app.sandbox.midtrans.com/snap/v2/vtweb/${res.data.snap_token}`;
    } catch (err) {
      Swal.fire("Gagal", "Terjadi kesalahan checkout.", "error");
    }
  };

  // --- 5. TAMPILAN (UI) ---
  if (loading)
    return (
      <div className="p-20 text-center font-bold text-gray-400">
        Memuat Keranjang...
      </div>
    );

  // Komponen Input Alamat agar bisa dipakai berulang (Desktop & Mobile)
  const AddressInput = () => (
    <div className="space-y-3">
      <textarea
        className="w-full border p-3 rounded-xl text-sm"
        placeholder="Alamat Utama"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <div className="grid grid-cols-2 gap-2">
        <input
          className="border p-3 rounded-xl text-sm"
          placeholder="Blok / No"
          value={addressDetail}
          onChange={(e) => setAddressDetail(e.target.value)}
        />
        <input
          className="border p-3 rounded-xl text-sm"
          placeholder="Kode Pos"
          value={postCode}
          onChange={(e) => setPostCode(e.target.value)}
        />
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-24 lg:py-10">
      <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-3 gap-8">
        {/* KOLOM KIRI: DAFTAR BARANG */}
        <div className="lg:col-span-2 space-y-4">
          <h1 className="text-2xl font-black mb-4">Keranjang Belanja</h1>
          {cart?.CartItems?.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-4 p-4 bg-white rounded-2xl border-2 transition-all ${
                selectedItems.includes(item.id)
                  ? "border-blue-500 shadow-md"
                  : "border-transparent"
              }`}
            >
              <input
                type="checkbox"
                checked={selectedItems.includes(item.id)}
                onChange={() => handleSelectItem(item.id)}
                className="w-5 h-5 accent-blue-600"
              />
              <img
                src={`${IMG_URL}${item.Product.imageUrl}`}
                className="w-20 h-20 object-cover rounded-xl"
              />
              <div className="flex-grow">
                <h4 className="font-bold">{item.Product.name}</h4>
                <p className="text-blue-600 font-bold">
                  Rp {item.Product.price.toLocaleString()}
                </p>
                <p className="text-gray-400 text-xs">Jumlah: {item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* KOLOM KANAN: RINGKASAN (DESKTOP) */}
        <div className="hidden lg:block bg-white p-6 rounded-[2rem] shadow-xl h-fit sticky top-20">
          <h3 className="font-black text-xl mb-4">Ringkasan</h3>
          <AddressInput />
          <div className="mt-6 pt-4 border-t flex justify-between items-center">
            <span className="font-bold text-gray-500">Total</span>
            <span className="text-2xl font-black text-blue-600">
              Rp {totalPrice.toLocaleString()}
            </span>
          </div>
          <button
            onClick={handleCheckout}
            className="w-full mt-6 bg-blue-600 text-white py-4 rounded-2xl font-bold transition-all active:scale-95"
          >
            Bayar Sekarang
          </button>
        </div>
      </div>

      {/* STICKY BAR (MOBILE) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t flex justify-between items-center z-40">
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold">
            Total Harga
          </p>
          <p className="text-xl font-black text-blue-600">
            Rp {totalPrice.toLocaleString()}
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold"
        >
          Checkout
        </button>
      </div>

      {/* MODAL (MOBILE) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/50"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="relative bg-white w-full rounded-t-3xl p-6 "
            >
              <h3 className="font-black text-xl mb-4">Konfirmasi Alamat</h3>
              <AddressInput />
              <button
                onClick={handleCheckout}
                className="w-full mt-6 bg-blue-600 text-white py-4 rounded-2xl font-bold"
              >
                Lanjut Bayar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
