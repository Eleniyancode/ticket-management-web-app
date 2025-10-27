import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "../landingpage/Header";
import Footer from "../../utils/Footer";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import data from "../../data.json";

export default function GetStarted() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  // 🔹 Password strength checker
  const getPasswordStrength = (password) => {
    if (!password) return "";

    const hasLetters = /[a-zA-Z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < 6) return "weak";
    if (hasLetters && hasNumbers && !hasSpecial) return "medium";
    if (hasLetters && hasNumbers && hasSpecial) return "strong";

    return "weak";
  };

  // 🧠 Validation function
  const validate = (name, value) => {
    let error = "";

    switch (name) {
      case "fullName":
        if (!value.trim()) {
          error = "Full name is required";
        } else if (value.trim().split(" ").length < 2) {
          error = "Please enter your first and last name";
        }
        break;

      case "email":
        if (!value) {
          error = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = "Enter a valid email (e.g. name@example.com)";
        }
        break;

      case "password":
        if (!value) {
          error = "Password is required";
        } else if (value.length < 6) {
          error = "Password must be at least 6 characters";
        }
        break;

      case "confirmPassword":
        if (!value) {
          error = "Please confirm your password";
        } else if (value !== formData.password) {
          error = "Passwords do not match";
        }
        break;

      default:
        break;
    }

    return error;
  };

  // 🪄 Handle field changes + real-time validation
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Validate current field
    const errorMessage = validate(name, value);
    setErrors({
      ...errors,
      [name]: errorMessage,
    });

    // Real-time password strength update
    if (name === "password") {
      const strength = getPasswordStrength(value);
      setPasswordStrength(strength);
    }

    // Real-time confirm password match check
    if (name === "confirmPassword" && value !== formData.password) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: "Passwords do not match",
      }));
    } else if (name === "confirmPassword") {
      setErrors((prev) => ({ ...prev, confirmPassword: "" }));
    }
  };

  // 🔹 Password strength color mapping
  const getStrengthColor = () => {
    switch (passwordStrength) {
      case "weak":
        return "bg-red-500 w-1/3";
      case "medium":
        return "bg-yellow-400 w-2/3";
      case "strong":
        return "bg-blue-500 w-full";
      default:
        return "bg-gray-300 w-0";
    }
  };

  // 🚀 On submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validate(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      e.target.reset();

      // Get existing users (from localStorage or data.json)
      const storedUsers = JSON.parse(localStorage.getItem("users")) || data;

      // Check if email already exists
      const existingUser = storedUsers.find((u) => u.email === formData.email);
      if (existingUser)
        return toast.error("Email already registered!", {
          position: "top-center",
        });

      // Create new user
      const newUser = {
        id: Date.now(),
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        tickets: [],
      };

      const updatedUsers = [...storedUsers, newUser];

      // Save updated user list to localStorage
      localStorage.setItem("users", JSON.stringify(updatedUsers));

      toast.success("Account created successfully!", {
        position: "top-center",
        autoClose: 2000,
      });

      setTimeout(() => navigate("/authentication"), 2000);
      console.log("Form data:", formData);
    }
  };

  function toggleShowPassword() {
    setShowPassword((showPassword) => !showPassword);
  }

  function toggleShowConfirmPassword() {
    setShowConfirmPassword((showPassword) => !showPassword);
  }

  function handleNavigate(e) {
    e.preventDefault();
    navigate("/authentication");
  }

  return (
    <>
      <Header />
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden p-10">
        <div className="bg-white dark:bg-gray-800 p-8 lg:w-[50%] rounded-xl shadow-md">
          <div className="flex flex-col justify-center items-center gap-3 mb-6">
            <p className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
              Sign Up
            </p>
            <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
              Create a new account
            </p>
          </div>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
                Full Name
              </p>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
                placeholder="Enter your full name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
              )}
            </label>
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
                Email
              </p>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
                placeholder="Enter your email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </label>
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
                Password
              </p>
              <div className="relative">
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
                  placeholder="Enter your password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={toggleShowPassword}
                  className="absolute right-2 top-5 text-gray-600 hover:text-gray-800"
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </button>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>
              {formData.password && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1 bg-gray-200 dark:bg-gray-600 rounded-full">
                    <div
                      className={`h-1 ${getStrengthColor()} rounded-full `}
                    ></div>
                  </div>
                  <p className={`text-sm}`}>{passwordStrength}</p>
                </div>
              )}
            </label>
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
                Confirm Password
              </p>
              <div className="relative">
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 focus:outline-0 focus:ring-0 border border-[#dbe0e6] dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal"
                  placeholder="Enter your password"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={toggleShowConfirmPassword}
                  className="absolute right-2 top-5 text-gray-600 hover:text-gray-800"
                >
                  {showConfirmPassword ? (
                    <AiOutlineEyeInvisible />
                  ) : (
                    <AiOutlineEye />
                  )}
                </button>
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </label>

            <div className="flex mt-6 items-center justify-center">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-[#4A90E2] text-white text-base font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Sign Up</span>
              </button>
            </div>
            <a
              className="text-sm font-medium italic text-gray-500 hover:underline self-center"
              href="#"
              onClick={(e) => handleNavigate(e)}
            >
              Already have an account? Login!
            </a>
          </form>
        </div>
      </div>
      <Footer />
      <ToastContainer />
    </>
  );
}
