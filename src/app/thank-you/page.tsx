"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Download, Home, Calendar } from "lucide-react";
import { useStore } from "@/store/useStore";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const { orders } = useStore();

  const order = orders.find((o) => o.id === orderId);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full">
        {/* Success Card */}
        <div className="glass-card p-8 text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Thank You!</h1>
          <p className="text-gray-600 mb-6">
            Your order has been placed successfully. Get ready to transform your
            practice!
          </p>

          {/* Order Details */}
          {order && (
            <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-500">Order ID</span>
                <span className="text-sm font-mono font-medium text-gray-900">
                  {order.id}
                </span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-500">Date</span>
                <span className="text-sm font-medium text-gray-900">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
              <hr className="border-gray-200 mb-3" />
              <div className="space-y-2 mb-3">
                {order.items.map((item) => (
                  <div
                    key={item.plan.id}
                    className="flex justify-between text-sm"
                  >
                    <span className="text-gray-700">{item.plan.name}</span>
                    <span className="font-medium">
                      ${(item.plan.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <hr className="border-gray-200 mb-3" />
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="text-xl font-bold text-gradient">
                  ${order.total.toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3">
            <Link
              href="/dashboard"
              className="w-full py-3 flex items-center justify-center gap-2 glass-button rounded-xl font-medium"
            >
              <Calendar className="w-4 h-4" />
              View My Programs
            </Link>
            <button className="w-full py-3 flex items-center justify-center gap-2 glass rounded-xl font-medium text-gray-700 hover:bg-white/60">
              <Download className="w-4 h-4" />
              Download Receipt
            </button>
            <Link
              href="/"
              className="w-full py-3 flex items-center justify-center gap-2 text-gray-500 hover:text-violet-600 transition-colors"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>

        {/* What's Next */}
        <div className="mt-8 glass-card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">What's Next?</h3>
          <div className="space-y-4">
            {[
              {
                step: "1",
                text: "Check your email for confirmation and login details",
              },
              { step: "2", text: "Access your programs from the dashboard" },
              {
                step: "3",
                text: "Download the PranaFlow app for mobile access",
              },
              {
                step: "4",
                text: "Join our community and start your first session",
              },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-violet-600">
                    {item.step}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
