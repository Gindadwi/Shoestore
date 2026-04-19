import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import ProductCard from "../components/ProductCard";
import SizeSelectorModal from "../components/SizeSelectorModal"; // Import Modal Baru
import { ArrowRight, Leaf, ShieldCheck, Truck, Globe } from "lucide-react";
import HeroPng from "../assets/BG-Hero.png";
import NewSepatu from "../assets/NewProduct.png";
import { motion } from "framer-motion";

export default function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const IMG_URL = "http://localhost:5000/uploads/";

  // --- STATE UNTUK MODAL ---
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Gagal mengambil produk", error);
    }
  };

  // Fungsi untuk membuka modal
  const handleOpenSelector = (product) => {
    setSelectedProductForModal(product);
    setIsModalOpen(true);
  };

  // Fungsi untuk menutup modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProductForModal(null);
  };

  // --- UPDATE FUNGSI ADD TO CART ---
  // Sekarang menerima 3 parameter: id, size (bisa null), quantity
  const handleAddToCart = async (productId, selectedSize, quantity = 1) => {
    const token = localStorage.getItem("token");

    if (!token) {
      Swal.fire({
        icon: "info",
        title: "Login Diperlukan",
        text: "Silakan login untuk mulai berbelanja.",
        confirmButtonColor: "#3b82f6",
        confirmButtonText: "Ke Halaman Login",
      }).then((result) => {
        if (result.isConfirmed) navigate("/login");
      });
      return;
    }

    //
    try {
      await API.post("/cart/add", {
        product_id: productId,
        quantity: quantity,
        selected_size: selectedSize, // Bisa null jika all size
      });

      window.dispatchEvent(new Event("cartUpdated"));

      Swal.fire({
        icon: "success",
        title: "Berhasil",
        text: selectedSize
          ? `Ukuran ${selectedSize} ditambahkan.`
          : `Item berhasil ditambahkan.`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: "top-end",
      });
    } catch (error) {
      console.error(error);
      Swal.fire("Gagal", "Gagal menambahkan item", "error");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen pb-20 ">
      {/* --- HERO SECTION --- */}
      <div className="relative  overflow-hidden min-h-96 md:min-h-full ">
        <img
          src={HeroPng}
          alt=""
          className="min-h-96 object-cover object-center w-full md:w-full md:h-full bg-cover bg-black "
        />
        <div className="absolute inset-0 bg-blue-950/40 "></div>
        <div className="md:max-w-[1080px] grid grid-cols-1 md:grid-cols-2 gap-5 mx-auto items-center text-center md:text-left px-10 absolute inset-0 z-10 mt-2.5 md:mt-10">
          <div>
            <h1 className="text-6xl md:text-7xl font-regular text-white leading-[1.1] tracking-tighter mb-8 md:mb-12">
              Explore <br />
              <span className="font-bold">Premium</span> <br />
              Shoes
            </h1>
            {/* Tombol-tombol di Kiri (Shop Now & Categories) */}
            {/* MODIFIKASI: Menggunakan flex (tanpa wrap) dan gap yang lebih kecil di mobile (gap-2 md:gap-4) */}
            <div className="flex flex-row items-center gap-2 md:gap-4 w-full justify-center md:justify-start">
              {/* Tombol Shop Now: Ukuran teks dan padding mengecil di mobile */}
              <button className="flex-1 sm:flex-none px-4 md:px-8 py-4 md:py-3 bg-white text-gray-950 font-semibold rounded-full flex items-center justify-center gap-2 hover:bg-gray-50 transition-all border border-gray-100 text-sm md:text-base whitespace-nowrap">
                Shop Now <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              {/* Tombol Categories: Menggunakan flex-1 agar lebar seimbang di mobile */}
              <button className="flex-1 sm:flex-none px-4 md:px-8 py-4 md:py-3 bg-white/50 backdrop-blur-sm text-gray-900 font-semibold rounded-full border border-white hover:bg-white/80 transition-all text-sm md:text-base whitespace-nowrap">
                Categories
              </button>
            </div>
          </div>
          {/* --- KOTAK PRODUK DI POJOK KANAN (FITUR UTAMA) --- */}

          <div className="hidden md:block md:absolute md:top-10 md:right-30 bg-white rounded-3xl p-4 shadow-2xl shadow-gray-200/50 border border-gray-100 z-30 w-[200px] md:w-[220px]">
            <div className="bg-gray-50 rounded-2xl p-6 aspect-square flex items-center justify-center">
              <img
                src={NewSepatu} // Ganti dengan path gambar produk sepatu tunggal
                alt="Premium Product"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="p-4 mt-1 flex justify-between items-center">
              <p className="text-gray-900 font-bold text-sm">
                Sepatu Premium A1
              </p>
              <div className="w-9 h-9 bg-gray-950 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- FEATURES BAR --- */}
      <div className="max-w-[90rem] mx-auto px-8 mt-10 mb-5 relative  z-20">
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-xl shadow-gray-100/50 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Eco-Friendly</h4>
              <p className="text-[11px] text-gray-400">Bahan Berkelanjutan</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Garansi Resmi</h4>
              <p className="text-[11px] text-gray-400">100% Produk Original</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Cepat & Aman</h4>
              <p className="text-[11px] text-gray-400">Pengiriman Seluruh RI</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-sm">Global Style</h4>
              <p className="text-[11px] text-gray-400">Tren Internasional</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Produk - MENJADI LEBIH PADAT (XL: 5 Kolom) */}
      <div className="max-w-[90rem] mx-auto px-4 md:px-8 mt-10">
        <h2 className="font-bold font-outfit text-center text-2xl text-gray-900 mb-4">
          Product Shoe Kami
        </h2>{" "}
        {/* Padding dikecilkan di mobile (px-4) */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-3 md:gap-6">
          {/* gap-3 untuk mobile agar tidak terlalu renggang, md:gap-6 untuk desktop */}
          {products.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              imgUrl={IMG_URL}
              onAdd={handleAddToCart}
              onOpenSelector={handleOpenSelector}
            />
          ))}
        </div>
        {/* --- PROMO BANNER --- */}
        <div className="max-w-[90rem] mx-auto px-4 md:px-8 mt-20">
          <div className="bg-blue-600 rounded-[3rem] overflow-hidden relative flex flex-col md:flex-row items-center p-10 md:p-20">
            <div className="relative z-10 text-center md:text-left md:w-1/2">
              <h2 className="text-4xl md:text-6xl font-black text-white leading-none mb-6">
                GET 20% OFF <br /> FOR YOUR FIRST ORDER
              </h2>
              <p className="text-blue-100 mb-8 text-lg font-medium">
                Gunakan kode promo{" "}
                <span className="bg-white/20 px-3 py-1 rounded-lg text-white">
                  NEWSTEP
                </span>{" "}
                saat checkout.
              </p>
              <button className="px-10 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-xl shadow-blue-900/20">
                Claim Voucher
              </button>
            </div>
            {/* Hiasan abstract atau gambar sepatu melayang bisa di taruh di md:w-1/2 */}
          </div>
        </div>
        {/* --- TESTIMONIAL SECTION --- */}
        <div className="max-w-[90rem] mx-auto px-4 md:px-8 mt-24 mb-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-gray-900">
              Apa Kata Mereka?
            </h2>
            <p className="text-gray-400 mt-2">
              Ribuan pelanggan sudah membuktikannya sendiri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Andi Wijaya",
                review:
                  "Sepatunya empuk banget, dipakai lari pagi nggak sakit sama sekali. Mantap!",
                stars: 5,
              },
              {
                name: "Siska Putri",
                review:
                  "Desainnya keren parah, kirain harganya jutaan ternyata terjangkau. Recommended!",
                stars: 5,
              },
              {
                name: "Budi Santoso",
                review:
                  "Pengiriman cepat, adminnya ramah. Barangnya original 100%.",
                stars: 5,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/40 transition-all group"
              >
                <div className="flex gap-1 mb-4 text-orange-400">
                  {[...Array(item.stars)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6 leading-relaxed">
                  "{item.review}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                    {item.name.charAt(0)}
                  </div>
                  <span className="font-bold text-gray-900">{item.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* --- MINI FAQ --- */}
        <div className="max-w-4xl mx-auto px-4 mt-20 mb-10">
          <h2 className="text-2xl font-black text-center mb-8">
            Sering Ditanyakan
          </h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900">
                Berapa lama pengiriman?
              </h4>
              <p className="text-sm text-gray-500 mt-2">
                Estimasi 2-4 hari kerja tergantung lokasi kamu.
              </p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900">
                Bisa tukar ukuran jika tidak pas?
              </h4>
              <p className="text-sm text-gray-500 mt-2">
                Bisa! Kami menyediakan garansi tukar ukuran 7 hari setelah
                barang sampai.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* --- KOMPONEN MODAL --- */}
      <SizeSelectorModal
        product={selectedProductForModal}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAdd={handleAddToCart} // Fungsi final add di dalam modal
        imgUrl={IMG_URL}
      />
    </div>
  );
}
