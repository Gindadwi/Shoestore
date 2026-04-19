import React, { useEffect, useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";
import { Package, Truck, CreditCard, Clock, ChevronRight } from "lucide-react";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders/my-orders");
        setOrders(res.data);
      } catch (err) {
        console.error("Gagal mengambil pesanan:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-600";
      case "pending":
        return "bg-yellow-100 text-yellow-600";
      case "failed":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center lg:text-left">
          <h1 className="text-3xl font-black text-gray-900">Pesanan Saya</h1>
          <p className="text-gray-500 mt-2">
            Pantau status pembayaran dan pengiriman paketmu.
          </p>
        </header>

        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl shadow-sm text-center">
              <Package className="mx-auto h-12 w-12 text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">
                Belum ada pesanan nih.
              </p>
            </div>
          ) : (
            orders.map((order, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={order.id}
                className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Header Card */}
                <div className="p-6 border-b border-gray-50 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 leading-none mb-1">
                        Order ID
                      </p>
                      <p className="font-bold text-sm text-gray-800">
                        {order.midtrans_order_id}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span
                      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                    <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-600">
                      {order.status_pengiriman || "Diproses"}
                    </span>
                  </div>
                </div>

                {/* Body Card (Items) */}
                <div className="p-6">
                  {order.OrderItems?.map((item) => (
                    <div key={item.id} className="flex gap-4 mb-4 last:mb-0">
                      <img
                        src={`http://localhost:5000/uploads/${item.Product.imageUrl}`}
                        alt={item.Product.name}
                        className="w-16 h-16 object-cover rounded-2xl bg-gray-100"
                      />
                      <div className="flex-grow">
                        <h4 className="font-bold text-gray-800 text-sm">
                          {item.Product.name}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {item.quantity} x Rp {item.price.toLocaleString()}
                        </p>
                        {item.selected_size && (
                          <span className="inline-block mt-1 text-[10px] bg-gray-100 px-2 py-0.5 rounded-md font-bold text-gray-500">
                            Size: {item.selected_size}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Card */}
                <div className="p-6 bg-gray-50/50 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-gray-500">
                      <Truck size={16} />
                      <span className="text-xs font-bold uppercase">
                        {order.kurir_name || "Kurir"}
                      </span>
                    </div>
                    {order.tracking_number && (
                      <div className="flex items-center gap-2 text-blue-600">
                        <Clock size={16} />
                        <span className="text-xs font-bold uppercase tracking-tight">
                          Resi: {order.tracking_number}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase text-gray-400 mb-1">
                      Total Belanja
                    </p>
                    <p className="text-xl font-black text-gray-900">
                      Rp {order.total_price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
