import { useState } from "react";
import { validateEmail, validatePassword } from "../utils/validators";

const useLoginForm = () => {
  const [values, setValues] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // ==========================
  // Handle Input Change
  // ==========================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ==========================
  // Validate Form
  // ==========================

  const validate = () => {
    const newErrors = {
      email: validateEmail(values.email),
      password: validatePassword(values.password),
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  // ==========================
  // Submit Form
  // ==========================

  const handleSubmit = async (onSubmit) => {
    if (!validate()) return;

    try {
      setLoading(true);

      await onSubmit(values);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    values,
    errors,
    loading,
    handleChange,
    handleSubmit,
  };
};

export default useLoginForm;