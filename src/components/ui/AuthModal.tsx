"use client";

import { useState } from "react";
import { useStore } from "@/store/useStore";
import { X, Eye, EyeOff } from "lucide-react";

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, setUser } = useStore();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isAuthModalOpen) return null;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (mode === "signup" && !formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Mock authentication
    const role = formData.email === "admin@gmail.com" ? "admin" : "user";
    setUser({
      id: Date.now().toString(),
      email: formData.email,
      name: mode === "signup" ? formData.name : formData.email.split("@")[0],
      role: role as "user" | "admin",
      createdAt: new Date().toISOString(),
    });
    setIsAuthModalOpen(false);
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsAuthModalOpen(false)}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-md glass-card rounded-2xl p-6 md:p-8 animate-fade-in">
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg hover:bg-violet-50 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">P</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {mode === "signin" ? "Welcome Back" : "Join PranaFlow"}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {mode === "signin"
              ? "Continue your yoga journey"
              : "Start your transformation today"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className={`input-glass w-full ${errors.name ? "border-red-400" : ""}`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={`input-glass w-full ${errors.email ? "border-red-400" : ""}`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Min. 6 characters"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className={`input-glass w-full pr-10 ${errors.password ? "border-red-400" : ""}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {mode === "signin" && (
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-violet-600 hover:text-violet-700"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 text-sm font-medium text-white glass-button rounded-xl"
          >
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        {/* Toggle Mode */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            {mode === "signin" ? (
              <>
                New here?{" "}
                <button
                  onClick={() => {
                    setMode("signup");
                    setErrors({});
                  }}
                  className="text-violet-600 hover:text-violet-700 font-medium"
                >
                  Start free trial
                </button>
              </>
            ) : (
              <>
                Already a member?{" "}
                <button
                  onClick={() => {
                    setMode("signin");
                    setErrors({});
                  }}
                  className="text-violet-600 hover:text-violet-700 font-medium"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>

        {/* Admin Hint */}
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-xs text-amber-700 text-center">
            <strong>Admin Login:</strong> admin@gmail.com / any password
          </p>
        </div>
      </div>
    </div>
  );
}
