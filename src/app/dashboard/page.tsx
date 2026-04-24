"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Package,
  Calendar,
  Clock,
  ArrowRight,
  PlayCircle,
  BookOpen,
} from "lucide-react";
import { useStore } from "@/store/useStore";

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, user, orders } = useStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const userOrders = orders.filter((o) => o.userId === user.id);

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Welcome back, <span className="text-gradient">{user.name}</span>
          </h1>
          <p className="text-gray-600">
            Here's an overview of your yoga journey.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-violet-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {userOrders.length}
              </span>
            </div>
            <p className="text-sm text-gray-600">Programs Purchased</p>
          </div>
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-cyan-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">0</span>
            </div>
            <p className="text-sm text-gray-600">Hours Practiced</p>
          </div>
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {new Date(user.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm text-gray-600">Member Since</p>
          </div>
        </div>

        {/* Orders */}
        <div className="glass-card p-6 lg:p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-violet-600" /> My Programs
          </h2>

          {userOrders.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-violet-100 flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No programs yet
              </h3>
              <p className="text-gray-600 mb-6">
                Start your journey by exploring our yoga programs.
              </p>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3 glass-button rounded-xl text-white font-medium"
              >
                Browse Programs <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {userOrders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-mono text-gray-500">
                      {order.id}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${order.status === "completed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={item.plan.id}
                        className="flex items-center gap-3"
                      >
                        <div
                          className="w-12 h-12 rounded-lg bg-cover bg-center shrink-0"
                          style={{ backgroundImage: `url(${item.plan.image})` }}
                        ></div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">
                            {item.plan.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {item.plan.duration}
                          </p>
                        </div>
                        <span className="text-sm font-medium">
                          ${(item.plan.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                    <button className="flex items-center gap-1 text-sm text-violet-600 hover:text-violet-700 font-medium">
                      <PlayCircle className="w-4 h-4" /> Start Practice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
