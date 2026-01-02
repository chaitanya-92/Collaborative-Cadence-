import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  signupRequest,
  signupSuccess,
  signupFailure,
} from "../Redux/Features/authSlice";
import api from "../api/api";
import { MyToast } from "../Atoms/MyToast";
import {
  validateEmail,
  validatePassword,
  getPasswordStrength,
  validateName,
  formatValidationError,
} from "../utils/validation";

const SignupArtist = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    artistType: "lyricist",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const mode = useSelector((state) => state.theme.mode);

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    const nameError = formatValidationError("name", formData.name);
    if (nameError) newErrors.name = nameError;

    const emailError = formatValidationError("email", formData.email);
    if (emailError) newErrors.email = emailError;

    const passwordError = formatValidationError("password", formData.password);
    if (passwordError) newErrors.password = passwordError;

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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
    dispatch(signupRequest());

    try {
      const response = await api.post("/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: "artist",
        artistType: formData.artistType,
      });

      const { user, token } = response.data.data;
      dispatch(signupSuccess({ user, token }));
      MyToast.success(`Welcome to CollabC, ${user.name}!`);
      
      if (user.artistType === "lyricist") {
        navigate("/lyricist-dashboard");
      } else if (user.artistType === "producer") {
        navigate("/producer-dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Signup failed. Please try again.";
      setErrors({ general: errorMsg });
      dispatch(signupFailure(errorMsg));
      MyToast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    MyToast.info("Google signup coming soon!");
  };

  const passwordStrength = getPasswordStrength(formData.password);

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
            Join as Artist
          </h2>
          <p style={{ color: "var(--textcolor)", opacity: 0.7 }} className="text-sm">
            Start creating and sharing your music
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

        {/* Google Sign Up Button */}
        <button
          type="button"
          onClick={handleGoogleSignup}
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
              Or sign up with email
            </span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--textcolor)" }}
            >
              Artist Name
            </label>
            <div className={`n-input-box ${errors.name ? 'border-red-500' : ''}`}>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Your artist name"
                className="w-full"
                disabled={loading}
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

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
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="your@email.com"
                className="w-full"
                disabled={loading}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Artist Type */}
          <div>
            <label
              htmlFor="artistType"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--textcolor)" }}
            >
              Artist Type
            </label>
            <div className="n-input-box">
              <select
                id="artistType"
                value={formData.artistType}
                onChange={(e) => handleInputChange("artistType", e.target.value)}
                className="w-full"
                style={{
                  backgroundColor: "transparent",
                  color: "var(--textcolor)",
                }}
                disabled={loading}
              >
                <option value="lyricist" style={{ backgroundColor: "var(--purple-button-bg)" }}>Lyricist</option>
                <option value="producer" style={{ backgroundColor: "var(--purple-button-bg)" }}>Producer</option>
              </select>
            </div>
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
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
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
            {formData.password && (
              <div className="mt-2">
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="h-1 flex-1 rounded-full"
                    style={{
                      backgroundColor:
                        mode === "dark" ? "var(--color2)" : "#e5e7eb",
                    }}
                  >
                    <div
                      className="h-1 rounded-full transition-all"
                      style={{
                        width: `${(passwordStrength.strength / 6) * 100}%`,
                        backgroundColor:
                          passwordStrength.color === "red"
                            ? "#ef4444"
                            : passwordStrength.color === "yellow"
                            ? "#eab308"
                            : "#22c55e",
                      }}
                    />
                  </div>
                  <span
                    className="text-xs font-medium"
                    style={{
                      color:
                        passwordStrength.color === "red"
                          ? "#ef4444"
                          : passwordStrength.color === "yellow"
                          ? "#eab308"
                          : "#22c55e",
                    }}
                  >
                    {passwordStrength.label}
                  </span>
                </div>
              </div>
            )}
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium mb-2"
              style={{ color: "var(--textcolor)" }}
            >
              Confirm Password
            </label>
            <div className={`n-input-box relative ${errors.confirmPassword ? 'border-red-500' : ''}`}>
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                placeholder="••••••••"
                className="w-full pr-12"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition hover:opacity-70"
                style={{ color: "var(--textcolor)" }}
              >
                {showConfirmPassword ? (
                  <i className="ri-eye-off-line text-lg"></i>
                ) : (
                  <i className="ri-eye-line text-lg"></i>
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
            )}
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
                Creating Account...
              </span>
            ) : (
              "Start Creating"
            )}
          </button>
        </form>

        {/* Footer */}
        <p
          className="text-center text-sm mt-6"
          style={{ color: "var(--textcolor)", opacity: 0.7 }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold hover:underline transition"
            style={{ color: "#3b82f6" }}
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupArtist;
