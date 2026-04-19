import { ShoppingCart, Expand } from "lucide-react";

export default function ProductCard({
  product,
  onAdd,
  imgUrl,
  onOpenSelector, // Prop baru untuk membuka modal
}) {
  const availableSizes = product.sizes ? String(product.sizes).split(",") : [];
  const hasMultipleSizes = availableSizes.length > 0;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full font-outfit">
      {/* Image Wrapper - Layout Landscape */}
      <div className="relative overflow-hidden aspect-[16/10] bg-gray-50 mx-2 mt-4 md:m-2 rounded-2xl border border-gray-100">
        <img
          src={`${imgUrl}${product.imageUrl}`}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/600x400?text=Shoe+Not+Found";
          }}
        />
        {/* Badge Kategori - Lebih Slim */}
        <div className="absolute top-1 left-2 md:top-3 md:left-3 bg-white/80 backdrop-blur-sm text-blue-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-inner border border-white">
          {product.category}
        </div>

        {/* Tombol Preview saat Hover */}
        <button
          onClick={() => onOpenSelector(product)}
          className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]"
        >
          <Expand className="w-5 h-5" />
          <span className="text-sm font-bold">Lihat Detail</span>
        </button>
      </div>

      {/* Content - Lebih Ringkas */}
      <div className="p-3 md:p-5 flex flex-col flex-grow">
        {" "}
        {/* Padding dinamis */}
        <h2 className="text-sm md:text-lg font-black text-gray-800 line-clamp-1 mb-1 group-hover:text-blue-600 transition-colors leading-tight">
          {product.name}
        </h2>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-auto pt-2 md:pt-4 gap-2">
          <div>
            <p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase leading-none mb-1">
              Harga
            </p>
            <p className="text-sm md:text-md font-black text-gray-900 leading-none">
              {new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                maximumFractionDigits: 0,
              }).format(product.price)}
            </p>
          </div>

          {/* Tombol Aksi */}
          {hasMultipleSizes ? (
            <button
              onClick={() => onOpenSelector(product)}
              className="w-full sm:w-auto px-3 py-2 md:px-3 md:py-3 bg-gray-900 text-white text-[10px] md:text-[12px] font-bold rounded-xl md:rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-600 transition-all active:scale-95 shadow-lg"
            >
              Pilih Ukuran
            </button>
          ) : (
            <button
              onClick={() => onAdd(product.id, null)}
              className="w-full sm:w-12 h-10 sm:h-12 bg-blue-600 text-white rounded-xl sm:rounded-2xl flex items-center justify-center hover:bg-blue-700 transition-all active:scale-95 shadow-lg"
            >
              <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
