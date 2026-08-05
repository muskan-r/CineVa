import { Link ,useNavigate} from "react-router-dom";
import {useEffect} from "react";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthCard from "../../components/auth/AuthCard";

import Logo from "../../components/ui/Logo";
import Button from "../../components/ui/Button";
import Checkbox from "../../components/ui/Checkbox";
import InputField from "../../components/ui/InputField";
import PasswordInput from "../../components/ui/PasswordInput";

import useLoginForm from "../../hooks/useLoginForm";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";


const Login = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const {
    values,
    errors,
    loading,
    handleChange,
    handleSubmit,
  } = useLoginForm();

  useEffect(() => {
  if (isAuthenticated) {
    navigate("/dashboard");
  }
}, [isAuthenticated, navigate]);

  const onSubmit = async (formData) => {
    try {
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      });
      console.log("Login response:", response);
      login(response.user, response.token);
      alert(response.message || "Login successful!");
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
      alert(
        error?.message ||
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    }
  };

  return (
    <AuthLayout>
      <AuthCard
        title="Welcome Back 👋"
        subtitle="Sign in to continue discovering amazing movies powered by AI."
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

          {/* Remember + Forgot */}

          <div className="flex items-center justify-between">
            <Checkbox
              id="remember"
              name="remember"
              label="Remember Me"
              checked={values.remember}
              onChange={handleChange}
            />

            <Link
              to="/forgot-password"
              className="text-sm text-red-500 transition hover:text-red-400"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}

          <Button
            type="submit"
            fullWidth
            loading={loading}
          >
            Sign In
          </Button>
        </form>

        {/* Divider */}

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-white/10" />

          <span className="text-sm text-zinc-500">
            OR
          </span>

          <div className="h-px flex-1 bg-white/10" />
        </div>

        {/* Google Button */}

        {/* <Button
          variant="outline"
          fullWidth
          leftIcon={<FcGoogle size={22} />}
        >
          Continue with Google
        </Button> */}

        {/* Footer */}

        <p className="mt-8 text-center text-sm text-zinc-400">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-red-500 hover:text-red-400"
          >
            Create Account
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  );
};

export default Login;