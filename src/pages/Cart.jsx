import React, { useEffect, useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";
import { jwtDecode } from "jwt-decode";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2 } from "lucide-react";

export default function Cart() {
  // --- 1. SEMUA STATE (TEMPAT SIMPAN DATA) ---
  const [cart, setCart] = useState(null);
  const [name, setName] = useState("");
  const [selectedItems, setSelectedItems] = useState([]);
  const [address, setAddress] = useState("");
  const [addressDetail, setAddressDetail] = useState("");
  const [postCode, setPostCode] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vouchers, setVouchers] = useState([]);
  const [selectedVoucher, setSelectedVoucher] = useState(null); // Voucher yang diklik
  const [discount, setDiscount] = useState(0); // Nilai potongan harga

  const IMG_URL = "http://localhost:5000/uploads/";

  // --- 2. FUNGSI AMBIL DATA (USER & KERANJANG) ---
  // 1. Fungsi khusus ambil data Keranjang
  const fetchCart = async () => {
    try {
      const res = await API.get("/cart");
      setCart(res.data);
      //Otomatis centang semua barang di awal
      // if (res.data?.CartItems) {
      //   setSelectedItems(res.data.CartItems.map((item) => item.id));
      // }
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
      if (user.name) setName(user.name);
      if (user.Alamat) setAddress(user.Alamat);
      if (user.AlamatPresisi) setAddressDetail(user.AlamatPresisi);
      if (user.kodePos) setPostCode(user.kodePos);
      if (user.nomorHp) setPhone(user.nomorHp);
    } catch (err) {
      console.error("Gagal mengambil profil user:", err);
    }
  };

  const fetchVoucher = async () => {
    try {
      const res = await API.get("/voucher");
      setVouchers(res.data);
    } catch (error) {
      console.log("Gagal mengambil voucher:", error);
    }
  };

  useEffect(() => {
    fetchCart();
    fetchUser();
    fetchVoucher();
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

      // PERBAIKAN DI SINI: Kirim object yang dipisah-pisah sesuai req.body di backend
      const res = await API.post("/orders/checkout", {
        CartItemIds: selectedItems,
        voucherCode: selectedVoucher?.code || null,
        totalAmount: finalPrice, // Total sebelum diskon, backend yang hitung diskonnya

        address: address, // Hanya alamat utama
        addressPresisi: addressDetail, // Detail blok/no
        kodePos: postCode, // Kode pos
        phone: phone, // Nomor telepon
        customer_name: name, // Nama (opsional, backend bisa ambil dari user)
        kurir_name: "JNE", // Tambahkan default atau buat state baru
        service_name: "REG", // Tambahkan default atau buat state baru
      });

      // Redirect ke Midtrans
      if (res.data.snap_token) {
        window.location.href = `https://app.sandbox.midtrans.com/snap/v2/vtweb/${res.data.snap_token}`;
      }
    } catch (err) {
      console.error("Detail Error:", err.response?.data); // Cek ini di console browser jika masih gagal
      Swal.fire(
        "Gagal",
        err.response?.data?.message || "Terjadi kesalahan checkout.",
        "error"
      );
    }
  };

  // --- 5. TAMPILAN (UI) ---
  if (loading)
    return (
      <div className="p-20 text-center font-bold text-gray-400">
        Memuat Keranjang...
      </div>
    );

  const finalPrice = totalPrice - discount;

  const handleApplyVoucher = async (voucherItem) => {
    try {
      // Pastikan 'totalPrice' di sini adalah total belanja saat ini (sebelum diskon)
      const res = await API.post("/voucher/validate", {
        code: voucherItem.code,
        totalOrder: totalPrice, // <--- Ini harus sesuai dengan nama variabel di backend
      });

      setDiscount(res.data.discountValue);
      setSelectedVoucher(voucherItem); // Simpan voucher yang aktif

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: res.data.message, // Menampilkan "Voucher berhasil dipasang!"
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      // AMBIL PESAN ERROR ASLI DARI BACKEND
      const errorMsg = error.response?.data?.message || "Terjadi kesalahan";

      setDiscount(0);
      setSelectedVoucher(null);

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: errorMsg, // Ini akan memunculkan "Minimal belanja..." atau "Kode voucher salah"
      });
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await API.delete(`/cart/${itemId}`);
      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: "Barang dihapus dari keranjang.",
        timer: 1500,
        showConfirmButton: false,
      });
      // Refresh data keranjang setelah penghapusan
      fetchCart();
    } catch (error) {
      console.error("Gagal menghapus item:", error);
    }
  };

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

              <div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-all"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* KOLOM KANAN: RINGKASAN (DESKTOP) */}
        <div className="hidden lg:block bg-white p-6 rounded-[2rem] shadow-xl h-fit sticky top-20">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mt-4">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Pilih Voucher Tersedia:
            </label>
            <div className="flex flex-wrap gap-2">
              {vouchers
                .filter((v) => v.isActive)
                .map((v) => (
                  <button
                    key={v.id}
                    onClick={() => handleApplyVoucher(v)}
                    className={`px-3 py-2 rounded-xl border-2 text-xs font-bold transition-all ${
                      selectedVoucher?.code === v.code
                        ? "border-blue-500 bg-blue-50 text-blue-600"
                        : "border-gray-100 bg-gray-50 hover:border-blue-300"
                    }`}
                  >
                    {v.code}
                  </button>
                ))}
            </div>
          </div>

          <h3 className="font-black text-xl mb-4">Ringkasan</h3>
          <AddressInput
            name={name}
            setName={setName}
            address={address}
            setAddress={setAddress}
            addressDetail={addressDetail}
            setAddressDetail={setAddressDetail}
            postCode={postCode}
            setPostCode={setPostCode}
            phone={phone}
            setPhone={setPhone}
          />
          {/* BAGIAN RINGKASAN HARGA */}
          <div className="mt-6 pt-4 border-t space-y-2">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span>Rp {totalPrice.toLocaleString()}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600 font-medium">
                <span>Diskon Voucher</span>
                <span>- Rp {discount.toLocaleString()}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-2 border-t">
              <span className="font-bold text-gray-800">Total Akhir</span>
              <span className="text-2xl font-black text-blue-600">
                Rp {finalPrice < 0 ? 0 : finalPrice.toLocaleString()}
              </span>
            </div>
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
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t   items-center z-40">
        <div className="bg-white p-4 flex flex-col gap-2 rounded-2xl shadow-sm border border-gray-100 mb-4">
          <h2 className="font-outfit">Pilih Vocher Tersedia:</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            {vouchers
              .filter((v) => v.isActive)
              .map((v) => (
                <button
                  key={v.id}
                  onClick={() => handleApplyVoucher(v)}
                  className={`px-3 py-2 rounded-xl border-2 text-xs font-bold transition-all ${
                    selectedVoucher?.code === v.code
                      ? "border-blue-500 bg-blue-50 text-blue-600"
                      : "border-gray-100 bg-gray-50 hover:border-blue-300"
                  }`}
                >
                  {v.code}
                </button>
              ))}
          </div>
        </div>

        <div className="flex justify-between items-center w-full">
          <div>
            <p className="text-xs text-gray-400 uppercase font-bold">
              Total Harga
            </p>
            <p className="text-xl font-black text-blue-600">
              Rp {finalPrice < 0 ? 0 : finalPrice.toLocaleString()}
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold"
          >
            Checkout
          </button>
        </div>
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
              <AddressInput
                name={name}
                setName={setName}
                address={address}
                setAddress={setAddress}
                addressDetail={addressDetail}
                setAddressDetail={setAddressDetail}
                postCode={postCode}
                setPostCode={setPostCode}
                phone={phone}
                setPhone={setPhone}
              />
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

// Komponen Input Alamat agar bisa dipakai berulang (Desktop & Mobile)
const AddressInput = ({
  name,
  setName,
  address,
  setAddress,
  addressDetail,
  setAddressDetail,
  postCode,
  setPostCode,
  phone,
  setPhone,
}) => (
  <div className="space-y-3">
    <div className="space-y-1">
      <label className="text-[10px] font-black uppercase text-gray-400 ml-1">
        Nama
      </label>
      <input
        type="text"
        className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white p-4 rounded-2xl text-sm transition-all outline-none font-medium"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>

    <div className="space-y-4">
      {/* Alamat Utama */}
      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase text-gray-400 ml-1">
          Alamat Lengkap
        </label>
        <textarea
          className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white p-4 rounded-2xl text-sm transition-all outline-none resize-none h-24 font-medium"
          placeholder="Nama Jalan, Nomor Rumah, RT/RW..."
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      {/* Grid untuk Detail Tambahan */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase text-gray-400 ml-1">
            Blok / No
          </label>
          <input
            type="text"
            className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white p-4 rounded-2xl text-sm transition-all outline-none font-medium"
            placeholder="Blok A1 / No. 12"
            value={addressDetail}
            onChange={(e) => setAddressDetail(e.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase text-gray-400 ml-1">
            Kode Pos
          </label>
          <input
            type="number"
            className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white p-4 rounded-2xl text-sm transition-all outline-none font-medium"
            placeholder="12345"
            value={postCode}
            onChange={(e) => setPostCode(e.target.value)}
          />
        </div>
      </div>

      {/* Nomor Telepon */}
      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase text-gray-400 ml-1">
          Nomor HP Aktif
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
            +62
          </span>
          <input
            type="text"
            className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white p-4 pl-12 rounded-2xl text-sm transition-all outline-none font-medium"
            placeholder="8123456789"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <p className="text-[9px] text-gray-400 ml-1 italic">
          *Pastikan nomor terhubung dengan WhatsApp
        </p>
      </div>
    </div>
  </div>
);
