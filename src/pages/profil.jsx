import React, { useState, useEffect } from "react";
import {
  User,
  Mail,
  MapPin,
  Phone,
  Camera,
  Save,
  Edit2,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import API from "../services/api";
import { jwtDecode } from "jwt-decode";
import Swal from "sweetalert2";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    telepon: "",
    Alamat: "",
    AlamatPresisi: "",
    kodePos: "",
  });

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded = jwtDecode(token);
        const res = await API.get(`/users/${decoded.id}`);
        setUserData(res.data);
      }
    } catch (err) {
      console.error("Gagal mengambil data profil");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    try {
      Swal.fire({
        title: "Menyimpan...",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);

      await API.put(`/users/${decoded.id}`, userData);

      Swal.fire("Berhasil", "Profil kamu telah diperbarui!", "success");
      setIsEditing(false);
    } catch (err) {
      Swal.fire("Gagal", "Terjadi kesalahan saat update data.", "error");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-gray-400">
        Memuat...
      </div>
    );

  return (
    <div className="bg-gray-50 min-h-screen py-10 pb-20">
      <div className="max-w-2xl mx-auto px-4">
        {/* KARTU PROFIL UTAMA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden"
        >
          {/* Header Visual */}
          <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
            <div className="absolute -bottom-12 left-8">
              <div className="w-24 h-24 rounded-3xl bg-white p-1 shadow-lg">
                <div className="w-full h-full rounded-[1.2rem] bg-blue-100 flex items-center justify-center text-blue-600 text-4xl font-black">
                  {userData.name?.charAt(0).toUpperCase()}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-16 p-8">
            <div className="flex justify-between items-start mb-10">
              <div>
                <h1 className="text-2xl font-black text-gray-900">
                  {userData.name}
                </h1>
                <p className="text-gray-400 font-medium text-sm">
                  {userData.email}
                </p>
              </div>

              <button
                onClick={() =>
                  isEditing ? handleUpdate() : setIsEditing(true)
                }
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all active:scale-95 text-sm ${
                  isEditing
                    ? "bg-green-600 text-white shadow-lg shadow-green-100"
                    : "bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white"
                }`}
              >
                {isEditing ? (
                  <>
                    <Save size={18} /> Simpan
                  </>
                ) : (
                  <>
                    <Edit2 size={18} /> Edit Profil
                  </>
                )}
              </button>
            </div>

            {/* FORM DATA USER */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup
                  label="Nama Lengkap"
                  icon={<User size={18} />}
                  value={userData.name}
                  disabled={!isEditing}
                  onChange={(val) => setUserData({ ...userData, name: val })}
                />
                <InputGroup
                  label="Nomor Telepon"
                  icon={<Phone size={18} />}
                  value={userData.telepon}
                  disabled={!isEditing}
                  placeholder="0812xxx"
                  onChange={(val) => setUserData({ ...userData, telepon: val })}
                />
              </div>

              <InputGroup
                label="Alamat Utama"
                icon={<MapPin size={18} />}
                value={userData.Alamat}
                disabled={!isEditing}
                placeholder="Jl. Nama Jalan No. XX"
                onChange={(val) => setUserData({ ...userData, Alamat: val })}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup
                  label="Detail Rumah (Blok/No)"
                  value={userData.AlamatPresisi}
                  disabled={!isEditing}
                  placeholder="Blok A2 No. 10"
                  onChange={(val) =>
                    setUserData({ ...userData, AlamatPresisi: val })
                  }
                />
                <InputGroup
                  label="Kode Pos"
                  value={userData.kodePos}
                  disabled={!isEditing}
                  placeholder="12345"
                  onChange={(val) => setUserData({ ...userData, kodePos: val })}
                />
              </div>
            </div>

            {isEditing && (
              <button
                onClick={() => setIsEditing(false)}
                className="w-full mt-8 py-4 text-gray-400 font-bold hover:text-red-500 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <X size={18} /> Batalkan Perubahan
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// --- SUB KOMPONEN INPUT ---
const InputGroup = ({
  label,
  icon,
  value,
  disabled,
  onChange,
  placeholder,
}) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
      {label}
    </label>
    <div
      className={`relative flex items-center transition-all ${
        disabled ? "opacity-80" : "scale-[1.02]"
      }`}
    >
      {icon && <span className="absolute left-4 text-gray-400">{icon}</span>}
      <input
        type="text"
        value={value || ""}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full py-4 rounded-2xl text-sm font-bold transition-all outline-none border-2 ${
          disabled
            ? "bg-gray-50 border-transparent text-gray-500 cursor-not-allowed"
            : "bg-white border-blue-100 text-gray-800 focus:border-blue-500 shadow-lg shadow-blue-50/50"
        } ${icon ? "pl-12 pr-4" : "px-6"}`}
      />
    </div>
  </div>
);
