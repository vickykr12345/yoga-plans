"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  Package,
  BarChart3,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { yogaPlans } from "@/data";

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated, orders } = useStore();

  const isAdmin = user?.email === "admin@gmail.com";

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/");
    }
  }, [isAuthenticated, isAdmin, router]);

  if (!isAuthenticated || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const totalUsers = new Set(orders.map((o) => o.userId).filter(Boolean)).size;
  const totalProducts = yogaPlans.length;

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">
            Manage your PranaFlow platform and monitor performance.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-violet-600" />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                +12%
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              ${totalRevenue.toFixed(2)}
            </div>
            <p className="text-sm text-gray-600">Total Revenue</p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-cyan-600" />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                +8%
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {totalOrders}
            </div>
            <p className="text-sm text-gray-600">Total Orders</p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-pink-600" />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                +15%
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{totalUsers}</div>
            <p className="text-sm text-gray-600">Active Users</p>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                Static
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {totalProducts}
            </div>
            <p className="text-sm text-gray-600">Programs</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="glass-card p-6 lg:p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-violet-600" /> Recent Orders
            </h2>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No orders yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">Order ID</th>
                    <th className="px-4 py-3">User</th>
                    <th className="px-4 py-3">Items</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 rounded-r-lg">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[...orders].reverse().map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-xs">
                        {order.id}
                      </td>
                      <td className="px-4 py-3">
                        {order.userId ? (
                          <span className="text-gray-900">User</span>
                        ) : (
                          <span className="text-gray-500">
                            Guest ({order.guestEmail})
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {order.items.map((i) => i.plan.name).join(", ")}
                      </td>
                      <td className="px-4 py-3 font-medium">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${order.status === "completed" ? "bg-emerald-100 text-emerald-700" : order.status === "pending" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Products Table */}
        <div className="glass-card p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-violet-600" /> Programs
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                <tr>
                  <th className="px-4 py-3 rounded-l-lg">Name</th>
                  <th className="px-4 py-3">Level</th>
                  <th className="px-4 py-3">Duration</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Sessions</th>
                  <th className="px-4 py-3 rounded-r-lg">Popular</th>
                </tr>
              </thead>
              <tbody>
                {yogaPlans.map((plan) => (
                  <tr
                    key={plan.id}
                    className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-lg bg-cover bg-center"
                          style={{ backgroundImage: `url(${plan.image})` }}
                        ></div>
                        <span className="font-medium text-gray-900">
                          {plan.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize">{plan.level}</td>
                    <td className="px-4 py-3">{plan.duration}</td>
                    <td className="px-4 py-3 font-medium">
                      ${plan.price.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">{plan.sessions}</td>
                    <td className="px-4 py-3">
                      {plan.popular ? (
                        <span className="px-2 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-medium">
                          Yes
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
