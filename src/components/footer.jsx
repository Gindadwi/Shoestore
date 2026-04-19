import React from "react";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  MapPin,
  Phone,
} from "lucide-react"; // Install lucide-react jika belum

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 lg:px-6">
        {/* GRID UTAMA: 1 Kolom di HP, 4 Kolom di Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Kolom 1: Brand & Bio */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-blue-600 tracking-tighter">
              Shoe<span className="text-gray-900">Store</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Solusi belanja kebutuhan teknologi terpercaya dengan pelayanan
              terbaik dan pengiriman cepat ke seluruh Indonesia.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-gray-50 rounded-full hover:text-blue-600 transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-50 rounded-full hover:text-blue-600 transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-gray-50 rounded-full hover:text-blue-600 transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Kolom 2: Tautan Belanja */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Belanja</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Semua Produk
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Kategori Terpopuler
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Promo Mingguan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Produk Terbaru
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Bantuan */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Bantuan</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Status Pesanan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Kebijakan Retur
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Metode Pembayaran
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 transition-all">
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Kontak Info */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Kontak Kami</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-600 shrink-0" />
                <span>Jl. Teknologi Raya No. 404, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-600 shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-600 shrink-0" />
                <span>support@tokokami.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* GARIS PEMBATAS & COPYRIGHT */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {currentYear} TokoKami. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-gray-400 hover:text-gray-900">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-gray-400 hover:text-gray-900">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
