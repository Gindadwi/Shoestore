import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Navigation,
  Send,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    nomorHp: "",
    kodePos: "",
    Alamat: "",
    AlamatPresisi: "",
    password: "",
  });

  const navigate = useNavigate();

  // Fungsi untuk menangani perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Update state form dengan nilai input yang berubah
    if (name === "nomorHp") {
      // Hanya izinkan angka untuk nomorHp
      const numericValue = value.replace(/\D/g, "");
      setForm({ ...form, [name]: numericValue });
    }
    setForm({ ...form, [name]: value });
  };

  // Fungsi untuk menangani pengiriman form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const empetyFields = Object.values(form).some((val) => val === "");
    if (empetyFields) {
      toast.error("Semua field harus diisi!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return;
    }

    try {
      await API.post("/auth/register", form);
      toast.success("Register berhasil! Mengalihkan ke halaman login...", {
        autoClose: 2000,
      });
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Register gagal!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-700 font-outfit p-6">
      <ToastContainer />
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-md p-5 md:p-10">
        {/* Header dan indikator pindah halaman  */}
        <div className="text-center">
          <h2 className=" text-gray-800 font-bold font-outfit text-2xl tracking-tight">
            Buat Akun Baru
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div
              className={`h-2 w-12 rounded-full transition-all ${
                step === 1 ? "bg-blue-600" : "bg-gray-200"
              }`}
            ></div>
            <div
              className={`h-2 w-12 rounded-full transition-all ${
                step === 2 ? "bg-blue-600" : "bg-gray-200"
              }`}
            ></div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 md:p-8 rounded-xl shadow-md w-full md:w-96"
        >
          {" "}
          {step === 1 ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="relative">
                <User className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  placeholder="Nama Lengkap"
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none "
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="email"
                  value={form.email}
                  placeholder="Email Aktif"
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none "
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  placeholder="Masukan Password"
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none "
                />
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full text-sm md:text-base py-3 md:py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
              >
                Lanjut ke Alamat
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="relative">
                <Phone className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="nomorHp"
                  value={form.nomorHp}
                  placeholder="Nomor Hp"
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none "
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="Alamat"
                  value={form.Alamat}
                  placeholder="Alamat Lengkap"
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none "
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="AlamatPresisi"
                  value={form.AlamatPresisi}
                  placeholder="Alamat Tambahan"
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none "
                />
              </div>
              <div className="relative">
                <Navigation className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="kodePos"
                  value={form.kodePos}
                  placeholder="Kode Pos"
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 md:py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:outline-none "
                />
              </div>
              <div className="flex flex-col md:flex gap-4">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex flex-[2] items-center justify-center gap-2 w-full text-sm md:text-base py-3 md:py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
                >
                  <Send className="w-5 h-5" />
                  Register
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className=" w-full text-sm md:text-base py-3 md:py-4 bg-gray-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-gray-700 transition-all active:scale-95"
                >
                  Kembali
                </button>
              </div>
            </div>
          )}
        </form>
        <p className="text-center mt-4">
          Sudah punya akun?{" "}
          <Link to="/login" className="text-blue-500">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
