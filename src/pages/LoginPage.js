import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Truck,
  AlertCircle,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import { useAuth, DEMO_CREDENTIALS } from "../Context/AuthContext";

export default function LoginPage() {
  const { user, login, loading, error, setError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  if (user) return <Navigate to="/dashboard" replace />;

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Enter a valid email address";
    if (!password) errs.password = "Password is required";
    else if (password.length < 6)
      errs.password = "Password must be at least 6 characters";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    await login(email, password);
  };

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setFieldErrors({});
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50/30 flex items-center justify-center p-4">
      <div className="w-full max-w-sm animate-fadeIn">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-600 rounded-2xl shadow-lg mb-4">
            <Truck size={26} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">AAJ</h1>
          <p className="text-sm text-gray-500 mt-1">
            Supply Chain Management Platform
          </p>
        </div>

        {/* Card */}
        <div className="card p-6 shadow-lg">
          <div className="mb-5">
            <h2 className="text-base font-semibold text-gray-900">
              Welcome back
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Sign in to your operations dashboard
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 p-3 mb-4 bg-red-50 border border-red-100 rounded-lg animate-fadeIn">
              <AlertCircle
                size={15}
                className="text-red-600 flex-shrink-0 mt-0.5"
              />
              <p className="text-xs text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setFieldErrors((p) => ({ ...p, email: "" }));
                  }}
                  placeholder="you@company.com"
                  className={`input-field pl-9 ${fieldErrors.email ? "border-red-400 focus:ring-red-400" : ""}`}
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
              {fieldErrors.email && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setFieldErrors((p) => ({ ...p, password: "" }));
                  }}
                  placeholder="Enter your password"
                  className={`input-field pl-9 pr-10 ${fieldErrors.password ? "border-red-400 focus:ring-red-400" : ""}`}
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-xs text-red-600 mt-1">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white text-sm font-semibold rounded-lg transition-all duration-150 shadow-sm active:scale-95 disabled:cursor-not-allowed mt-1"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-dashed border-gray-200">
            <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Demo Credentials
            </p>
            <p className="text-xs text-gray-600 font-mono">
              {DEMO_CREDENTIALS.email}
            </p>
            <p className="text-xs text-gray-600 font-mono">
              {DEMO_CREDENTIALS.password}
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-2 text-xs font-medium text-primary-600 hover:text-primary-700 transition-colors"
            >
              Auto-fill →
            </button>
          </div>
        </div>

       
      </div>
    </div>
  );
}
