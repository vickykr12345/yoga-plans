"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle, ShoppingCart, Clock, Users, Star } from "lucide-react";
import { yogaPlans } from "@/data";
import { useStore } from "@/store/useStore";
import toast from "react-hot-toast";

export default function PricingPage() {
  const { addToCart, getCartCount } = useStore();

  const handleAddToCart = (plan: (typeof yogaPlans)[0]) => {
    addToCart(plan);
    toast.success(`${plan.name} added to cart!`);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-20 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700"></div>
        <div className="absolute inset-0 bg-gradient-mesh opacity-50"></div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-violet-400 rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-cyan-400 rounded-full blur-[100px] opacity-30"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Yoga Plans & Pricing
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Choose the perfect program for your practice. All plans include
            lifetime access and a 30-day money-back guarantee.
          </p>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="section-padding -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {yogaPlans.map((plan) => (
              <div
                key={plan.id}
                className={`glass-card overflow-hidden group relative ${plan.popular ? "ring-2 ring-violet-500 lg:scale-105" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-violet-600 to-cyan-500 text-white text-center py-2 text-sm font-semibold">
                    MOST POPULAR
                  </div>
                )}

                <div
                  className={`relative h-52 overflow-hidden ${plan.popular ? "mt-10" : ""}`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url(${plan.image})` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {plan.duration}
                    </span>
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium capitalize flex items-center gap-1">
                      <Users className="w-3 h-3" /> {plan.level}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-bold text-gradient">
                      ${plan.price}
                    </span>
                    {plan.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">
                        ${plan.originalPrice}
                      </span>
                    )}
                    <span className="text-sm text-gray-500 ml-auto">
                      {plan.sessions} sessions
                    </span>
                  </div>

                  <div className="space-y-2 mb-6">
                    {plan.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm"
                      >
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleAddToCart(plan)}
                    className="w-full py-3 flex items-center justify-center gap-2 glass-button rounded-xl text-sm font-medium"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Money Back Guarantee */}
          <div className="mt-16 glass-card p-8 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              30-Day Money-Back Guarantee
            </h3>
            <p className="text-gray-600">
              Not satisfied? Get a full refund within 30 days, no questions
              asked. We're confident you'll love your practice.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
