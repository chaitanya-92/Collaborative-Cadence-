import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginRequest, loginSuccess, loginFailure } from "../Redux/Features/authSlice";
import api from "../api/api";
import { MyToast } from "../Atoms/MyToast";
import { validateEmail, formatValidationError } from "../utils/validation";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.theme.mode);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    const emailError = formatValidationError("email", formData.email);
    if (emailError) newErrors.email = emailError;

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    dispatch(loginRequest());

    try {
      const response = await api.post("/auth/login", formData);
      const { user, token } = response.data.data;

      dispatch(loginSuccess({ user, token }));
      MyToast.success(`Welcome back, ${user.name}!`);

      // Navigate based on user role
      if (user.role === "user") {
        navigate("/");
      } else if (user.role === "artist") {
        if (user.artistType === "lyricist") {
          navigate("/lyricist-dashboard");
        } else if (user.artistType === "producer") {
          navigate("/producer-dashboard");
        } else {
          navigate("/");
        }
      } else {
        navigate("/");
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Invalid email or password";
      setErrors({ general: errorMsg });
      dispatch(loginFailure(errorMsg));
      MyToast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    // TODO: Implement Google OAuth
    MyToast.info("Google login coming soon!");
    // In production, this would redirect to Google OAuth
    // window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/google`;
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-8"
      style={{ backgroundColor: "var(--color2)" }}
    >
      <div
        className="w-full max-w-md rounded-xl shadow-2xl p-8"
        style={{ backgroundColor: "var(--color3)" }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--textcolor)" }}>
            CollabC
          </h1>
          <h2
            className="text-2xl font-semibold mb-2"
            style={{ color: "var(--textcolor)" }}
          >
            Welcome Back
          </h2>
          <p style={{ color: "var(--textcolor)", opacity: 0.7 }} className="text-sm">
            Sign in to continue your musical journey
          </p>
        </div>

        {/* Error Alert */}
        {errors.general && (
          <div
            className="px-4 py-3 rounded-lg mb-4 text-sm"
            style={{
              backgroundColor: mode === "dark" ? "rgba(239, 68, 68, 0.1)" : "#fee2e2",
              border: "1px solid",
              borderColor: mode === "dark" ? "rgba(239, 68, 68, 0.3)" : "#fca5a5",
              color: mode === "dark" ? "#fca5a5" : "#dc2626",
            }}
          >
            {errors.general}
          </div>
        )}

        {/* Google Sign In Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border-2 mb-4 transition-all duration-200 hover:shadow-lg"
          style={{
            backgroundColor: mode === "dark" ? "var(--color2)" : "#ffffff",
            borderColor: mode === "dark" ? "var(--color3)" : "#e5e7eb",
            color: "var(--textcolor)",
          }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span className="font-medium">Continue with Google</span>
        </button>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div
              className="w-full border-t"
              style={{ borderColor: mode === "dark" ? "var(--color3)" : "#e5e7eb" }}
            ></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span style={{ color: "var(--textcolor)", opacity: 0.7 }}>
              Or continue with email
            </span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--textcolor)" }}
            >
              Email Address
            </label>
            <div className={`n-input-box ${errors.email ? 'border-red-500' : ''}`}>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                className="w-full"
                disabled={loading}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--textcolor)" }}
            >
              Password
            </label>
            <div className={`n-input-box relative ${errors.password ? 'border-red-500' : ''}`}>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••"
                className="w-full pr-12"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition hover:opacity-70"
                style={{ color: "var(--textcolor)" }}
              >
                {showPassword ? (
                  <i className="ri-eye-off-line text-lg"></i>
                ) : (
                  <i className="ri-eye-line text-lg"></i>
                )}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm hover:underline"
              style={{ color: "#3b82f6" }}
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transform hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Logging in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Footer */}
        <p
          className="text-center text-sm mt-6"
          style={{ color: "var(--textcolor)", opacity: 0.7 }}
        >
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold hover:underline transition"
            style={{ color: "#3b82f6" }}
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
