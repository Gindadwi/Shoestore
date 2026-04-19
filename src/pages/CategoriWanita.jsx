// 1. Tambahkan useState di sini
import React, { useState, useEffect } from "react";
import API from "../services/api"; // Pastikan API diimpor
import Card from "../components/ProductCard";
import SizeSelectorModal from "../components/SizeSelectorModal"; // Pastikan ini diimpor
import { Search, X } from "lucide-react";
import Swal from "sweetalert2";

export default function CategoriPria() {
  // 2. Pastikan nama state dan fungsi pengaturnya sinkron
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");

  const IMG_URL = "http://localhost:5000/uploads/";

  const fecthPria = async () => {
    try {
      const res = await API.get("/products?category=Wanita");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fecthPria();
  }, []);

  // logika filter pencarian berdasaran nama
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenSelector = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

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

    try {
      await API.post("/cart/add", {
        product_id: productId,
        quantity: quantity,
        selected_size: selectedSize,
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
    <div className="p-2">
      {/* Judul & Deskripsi */}
      <div className="max-w-2xl mx-auto text-center mt-8 px-4">
        <h1 className="font-outfit text-3xl font-black text-gray-900">
          Kategori Sepatu Wanita
        </h1>
        <p className="text-sm font-outfit text-gray-500 mt-3">
          "Tingkatkan performa dan gaya harianmu dengan pilihan sepatu wanita
          tangguh, mulai dari lari hingga gaya jalanan yang kasual."
        </p>
      </div>

      {/* Memebuart search */}
      <div className="flex justify-center lg:justify-end mt-4 px-4">
        <div className="relative w-full max-w-md group ">
          <Search
            className="absolute top-1/2 left-4 transform -translate-y-1/2 text-gray-500"
            size={20}
          />

          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full  lg:w-10/12 pl-14 bg-white mx-auto p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Tombol X untuk hapus teks (UX agar lebih premium) */}
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3  top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <div className=" mx-auto mt-3">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
            {filteredProducts.map((data) => (
              <Card
                key={data.id}
                product={data}
                imgUrl={IMG_URL}
                onAdd={handleAddToCart}
                onOpenSelector={handleOpenSelector}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-20 px-6 font-outfit border border-gray-100 bg-white rounded-[2rem] shadow-sm max-w-md mx-auto mt-10">
            <Search className="w-16 h-16 text-gray-200 mb-6" strokeWidth={1} />
            <p className="text-xl font-bold text-gray-700">
              Produk Tidak Ditemukan
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Maaf, pencarian{" "}
              <span className="text-blue-600 font-bold">"{search}"</span> tidak
              cocok dengan produk pria kami. Coba model lain?
            </p>
          </div>
        )}
      </div>

      <SizeSelectorModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAdd={handleAddToCart} // Fungsi final add di dalam modal
        imgUrl={IMG_URL}
      />
    </div>
  );
}
