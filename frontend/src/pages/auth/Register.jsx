import { Link ,useNavigate} from "react-router-dom";
import {useEffect} from "react";
import {useAuth} from "../../context/AuthContext";
import {
  HiOutlineEnvelope,
  HiOutlineUser,
} from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";

import Logo from "../../components/ui/Logo";
import Button from "../../components/ui/Button";
import Checkbox from "../../components/ui/Checkbox";
import InputField from "../../components/ui/InputField";
import PasswordInput from "../../components/ui/PasswordInput";

import useRegisterForm from "../../hooks/useRegisterForm";
import { registerUser } from "../../services/authService";

const Register = () => {
  const navigate = useNavigate();
  const {
    values,
    errors,
    loading,
    handleChange,
    handleSubmit,
  } = useRegisterForm();

  const { isAuthenticated } = useAuth();
  useEffect(() => {
  if (isAuthenticated) {
    navigate("/dashboard");
  }
}, [isAuthenticated, navigate]);

  const onSubmit = async (formData) => {
    try {
      const response = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      console.log("Registration response:", response);
      alert(response.message || "Registration successful!");
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      alert(
        error?.message ||
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Create Your Account 🎬"
        subtitle="Join thousands of movie lovers discovering films."
      >
        {/* Logo */}

        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        {/* Form */}

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(onSubmit);
          }}
        >
          {/* Full Name */}

          <InputField
            label="Full Name"
            name="name"
            value={values.name}
            onChange={handleChange}
            icon={<HiOutlineUser />}
            error={errors.name}
          />

          {/* Email */}

          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            icon={<HiOutlineEnvelope />}
            error={errors.email}
          />

          {/* Password */}

          <PasswordInput
            label="Password"
            name="password"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
          />

          {/* Confirm Password */}

          <PasswordInput
            label="Confirm Password"
            name="confirmPassword"
            value={values.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            autoComplete="new-password"
          />

          {/* Terms */}

          <Checkbox
            id="agree"
            name="agree"
            label="I agree to the Terms & Conditions"
            checked={values.agree}
            onChange={handleChange}
          />

          {errors.agree && (
            <p className="text-sm text-red-400">
              {errors.agree}
            </p>
          )}

          {/* Register Button */}

          <Button
            type="submit"
            fullWidth
            loading={loading}
          >
            Create Account
          </Button>
        </form>

        {/* Divider */}

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10"></div>

          <span className="text-sm text-zinc-500">
            OR
          </span>

          <div className="h-px flex-1 bg-white/10"></div>
        </div>

        {/* Google */}

        {/* <Button
          variant="outline"
          fullWidth
          leftIcon={<FcGoogle size={22} />}
        >
          Continue with Google
        </Button> */}

        {/* Login */}

        <p className="mt-8 text-center text-sm text-zinc-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-red-500 hover:text-red-400"
          >
            Login
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
};

export default Register;