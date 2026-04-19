import { useState } from "react";
import { X, ShoppingCart, Minus, Plus } from "lucide-react";

export default function SizeSelectorModal({
  product,
  isOpen,
  onClose,
  onAdd,
  imgUrl,
}) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const availableSizes = product?.sizes ? String(product.sizes).split(",") : [];

  if (!isOpen || !product) return null;

  const handleConfirmAdd = () => {
    onAdd(product.id, selectedSize, quantity);
    onClose();
    setSelectedSize(null);
    setQuantity(1);
  };

  return (
    // MODIFIKASI: items-end di mobile (muncul dari bawah), items-center di desktop (tengah)
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4 font-outfit">
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* MODIFIKASI MODAL CONTENT: 
          - rounded-t-[2.5rem] (hanya atas) untuk mobile, rounded-3xl (semua sisi) untuk desktop
          - max-h-[95vh] & overflow-y-auto: Kunci agar modal bisa di-scroll jika konten kepanjangan di HP
      */}
      <div className="relative bg-white rounded-t-[2.5rem] md:rounded-3xl shadow-2xl w-full md:max-w-4xl max-h-[95vh] md:max-h-[90vh] overflow-y-auto md:overflow-hidden flex flex-col md:flex-row border border-gray-100 transition-all transform">
        {/* MODIFIKASI TOMBOL CLOSE: Posisi tetap (absolute) agar selalu terlihat saat scroll */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-white/80 backdrop-blur-md shadow-sm border border-gray-100 text-gray-500 hover:text-red-500 rounded-full transition-colors active:scale-90"
        >
          <X className="w-5 h-5" />
        </button>

        {/* MODIFIKASI BAGIAN GAMBAR: 
            - max-h-[250px] di mobile agar tidak memakan seluruh layar HP
            - p-6 (mobile) vs p-12 (desktop) untuk efisiensi ruang
        */}
        <div className="w-full md:w-1/2 bg-gray-50 p-6 md:p-12 flex items-center justify-center shrink-0">
          <img
            src={`${imgUrl}${product.imageUrl}`}
            alt={product.name}
            className="w-full max-h-[250px] md:max-h-full object-contain aspect-square mix-blend-multiply"
          />
        </div>

        {/* MODIFIKASI INFO PRODUK: p-6 di mobile agar tidak terlalu mepet tapi tetap hemat ruang */}
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col">
          <div className="mb-2 bg-blue-50 text-blue-700 text-[10px] md:text-[11px] font-bold uppercase tracking-widest px-3 py-1 md:px-4 md:py-1.5 rounded-full inline-block self-start">
            {product.category}
          </div>

          {/* MODIFIKASI TEXT SIZE: text-2xl di mobile, text-3xl di desktop agar proporsional */}
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-1">
            {product.name}
          </h2>
          <p className="text-2xl md:text-3xl font-black text-blue-600 md:mb-6">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              maximumFractionDigits: 0,
            }).format(product.price)}
          </p>

          <div className="h-[1px] bg-gray-100 mb-4 md:mb-6"></div>

          {/* MODIFIKASI DESKRIPSI: line-clamp-3 agar teks panjang otomatis terpotong di mobile */}
          <p className="text-xs md:text-sm text-gray-500 mb-6 md:mb-8 leading-relaxed line-clamp-3 md:line-clamp-none">
            Sepatu premium dengan desain modern yang nyaman digunakan sepanjang
            hari. Dibuat dari bahan berkualitas tinggi untuk daya tahan
            maksimal.
          </p>

          {/* MODIFIKASI SIZE PICKER: Ukuran kotak lebih kecil (w-10) di mobile agar muat ke samping */}
          <div className="mb-6 md:mb-8">
            <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
              Pilih Ukuran (Size)
            </p>
            <div className="flex flex-wrap gap-2 md:gap-2.5">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-10 h-10 md:w-12 md:h-12 text-xs md:text-sm font-bold rounded-xl md:rounded-2xl border-2 transition-all ${
                    selectedSize === size
                      ? "border-blue-600 bg-blue-600 text-white shadow-lg"
                      : "border-gray-100 bg-gray-50 text-gray-600"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* MODIFIKASI FOOTER MODAL: 
              - sm:flex-row: Berdampingan di tablet/desktop, tumpuk di mobile jika layar sangat sempit
              - pt-4 (mobile) vs pt-6 (desktop)
          */}
          <div className="mt-auto flex flex-col sm:flex-row items-center gap-3 md:gap-4 pt-4 md:pt-6 border-t border-gray-100">
            {/* Quantity Control: w-full di mobile agar tombol +/- mudah ditekan */}
            <div className="flex items-center gap-4 bg-gray-50 rounded-xl md:rounded-2xl p-1 md:p-1.5 border border-gray-100 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-black text-lg md:text-xl text-gray-800">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Tombol Add: h-12 di mobile agar lebih slim, h-14 di desktop */}
            <button
              disabled={availableSizes.length > 0 && !selectedSize}
              onClick={handleConfirmAdd}
              className={`w-full h-12 md:h-14 font-black rounded-xl md:rounded-2xl flex items-center justify-center gap-3 transition-all text-sm md:text-base ${
                availableSizes.length > 0 && !selectedSize
                  ? "bg-gray-100 text-gray-400"
                  : "bg-blue-600 text-white shadow-lg"
              }`}
            >
              <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
              <span className="whitespace-nowrap">
                {selectedSize ? `Tambah (${quantity})` : "Pilih Ukuran"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
