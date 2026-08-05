// ==============================
// Name Validation
// ==============================

export const validateName = (name) => {
  if (!name.trim()) {
    return "Full name is required.";
  }

  if (name.trim().length < 3) {
    return "Name must be at least 3 characters.";
  }

  return "";
};

// ==============================
// Email Validation
// ==============================

export const validateEmail = (email) => {
  if (!email.trim()) {
    return "Email is required.";
  }

  const emailRegex =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!emailRegex.test(email)) {
    return "Please enter a valid email address.";
  }

  return "";
};

// ==============================
// Password Validation
// ==============================

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required.";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters.";
  }

  if (!/[A-Z]/.test(password)) {
    return "Password must contain one uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must contain one lowercase letter.";
  }

  if (!/[0-9]/.test(password)) {
    return "Password must contain one number.";
  }

  return "";
};

// ==============================
// Confirm Password
// ==============================

export const validateConfirmPassword = (
  password,
  confirmPassword
) => {
  if (!confirmPassword) {
    return "Please confirm your password.";
  }

  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }

  return "";
};