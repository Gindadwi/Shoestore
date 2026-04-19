import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // Pastikan framer-motion terinstal
import confetti from "canvas-confetti";
// Variasi animasi untuk gerakan masuk container
const containerVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      delayChildren: 0.3,
      staggerChildren: 0.2, // Elemen dalam akan masuk bergantian
    },
  },
};

// Variasi animasi untuk elemen di dalam
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export default function Success() {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    // Efek Konfeti saat halaman pertama kali dimuat
    if (showConfetti) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }, // Muncul dari agak bawah tengah
        colors: ["#22c55e", "#3b82f6", "#f59e0b"], // Hijau, Biru, Emas
      });
      // Matikan konfeti setelah 3 detik agar tidak membebani memori
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center overflow-hidden">
      {/* 1. Container Utama dengan animasi masuk */}
      <motion.div
        className="bg-white p-12 rounded-3xl shadow-xl max-w-md w-full relative"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* 2. Ikon Centang Beranimasi (Tailwind CSS animation) */}
        <motion.div
          className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-green-200 shadow-md relative group"
          variants={itemVariants}
          whileHover={{ scale: 1.1 }} // Membesar sedikit saat di-hover
        >
          {/* Efek denyut halus di belakang ikon centang */}
          <div className="absolute inset-0 bg-green-200 rounded-full animate-ping opacity-20 group-hover:opacity-40"></div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 relative z-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <motion.path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
              // Animasi coretan centang (Framer Motion)
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>

        {/* 3. Teks Beranimasi */}
        <motion.h1
          className="text-3xl font-extrabold text-gray-900 mb-3"
          variants={itemVariants}
        >
          Pembayaran Berhasil!
        </motion.h1>

        <motion.p
          className="text-gray-500 mb-10 text-lg leading-relaxed"
          variants={itemVariants}
        >
          Pesanan Anda sedang kami proses. Terima kasih banyak telah berbelanja
          di toko kami.
        </motion.p>

        {/* 4. Tombol dengan Animasi Hover */}
        <motion.div variants={itemVariants}>
          <Link
            to="/"
            className="block w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-200 hover:shadow-lg active:scale-95"
          >
            Kembali Berbelanja
          </Link>
        </motion.div>
      </motion.div>

      {/* Pesan kecil opsional */}
      <p className="text-center text-gray-400 text-xs mt-6">
        Informasi pesanan sudah dikirim ke email Anda.
      </p>
    </div>
  );
}
