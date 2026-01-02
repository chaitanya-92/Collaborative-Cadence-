/**
 * Validation utilities for forms
 */

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

export const getPasswordStrength = (password) => {
  if (!password) return { strength: 0, label: "", color: "" };
  
  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[@$!%*?&]/.test(password)) strength++;

  if (strength <= 2) {
    return { strength, label: "Weak", color: "red" };
  } else if (strength <= 4) {
    return { strength, label: "Medium", color: "yellow" };
  } else {
    return { strength, label: "Strong", color: "green" };
  }
};

export const validateName = (name) => {
  return name.trim().length >= 2 && name.trim().length <= 50;
};

export const formatValidationError = (field, value) => {
  switch (field) {
    case "email":
      if (!value) return "Email is required";
      if (!validateEmail(value)) return "Please enter a valid email address";
      return "";
    case "password":
      if (!value) return "Password is required";
      if (value.length < 8) return "Password must be at least 8 characters";
      if (!validatePassword(value)) {
        return "Password must contain uppercase, lowercase, and number";
      }
      return "";
    case "name":
      if (!value) return "Name is required";
      if (!validateName(value)) return "Name must be 2-50 characters";
      return "";
    case "confirmPassword":
      if (!value) return "Please confirm your password";
      return "";
    default:
      return "";
  }
};

