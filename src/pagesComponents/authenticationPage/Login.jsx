import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import data from "../../data.json"; // local JSON import

export default function Login({ setUser }) {
  //handling navigation
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Validation function
  const validate = (name, value) => {
    let error = "";

    if (name === "email") {
      if (!value) {
        error = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Enter a valid email (e.g. name@example.com)";
      }
    }

    if (name === "password") {
      if (!value) {
        error = "Password is required";
      } else if (value.length < 6) {
        error = "Password must be at least 6 characters long";
      }
    }

    return error;
  };

  // Handles input changes + real-time validation
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // Validate the field as user types
    const errorMessage = validate(name, value);
    setErrors({
      ...errors,
      [name]: errorMessage,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields before submit
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validate(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    // If no errors, submit
    if (Object.keys(newErrors).length === 0) {
      // 🔍 Find user with matching email and password
      const storedUsers = JSON.parse(localStorage.getItem("users")) || data;

      const foundUser = storedUsers.find(
        (user) =>
          user.email === formData.email && user.password === formData.password
      );

      if (foundUser) {
        // ✅ Show success toast
        toast.success("Login successful!", {
          position: "top-center",
          autoClose: 2000,
          // onClose: () => {
          //   // Navigate after toast closes
          //   navigate("/dashboard", { state: { user: foundUser } });
          // },
        });

        setUser(foundUser); // save logged-in user globally
        setTimeout(() => navigate("/dashboard"), 2000);
        console.log("Logged in as:", foundUser.fullName);
      } else {
        // ❌ Show error toast
        toast.error("Invalid email or password", {
          position: "top-center",
          autoClose: 2000,
        });
      }

      console.log("Form submitted successfully:", formData);
    }
  };

  function handleNavigate(e) {
    e.preventDefault();
    navigate("/getStarted");
  }

  function togglePassword() {
    setShowPassword((showPassword) => !showPassword);
  }

  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background-light dark:bg-background-dark group/design-root overflow-x-hidden">
        <div className="bg-white dark:bg-gray-800 p-8 lg:w-[40%] rounded-xl shadow-md">
          <div className="flex flex-col justify-center items-center gap-3 mb-6">
            <p className="text-[#111418] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
              Login
            </p>
            <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
              Access your account
            </p>
          </div>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="flex flex-col min-w-40 flex-1">
              <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">
                Email
              </p>
              <div className="relative">
                <input
                  className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 border focus:outline-0 focus:ring-0 focus:border-blue-300 dark:border-gray-600 bg-white focus:border-primary h-14 placeholder:text-[#617589] p-[15px] text-base font-normal ${
                    errors.email && "border-red-500"
                  } leading-normal pr-12`}
                  placeholder="Enter your email"
                  value={formData.email}
                  name="email"
                  onChange={handleChange}
                />
              </div>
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
                  className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:bg-gray-700 border focus:outline-0 focus:ring-0 focus:border-blue-300 ${
                    errors.password && "border-red-500"
                  } bg-white h-14 placeholder:text-[#617589] p-[15px] text-base font-normal leading-normal pr-12`}
                  placeholder="Enter your password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  name="password"
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute right-2 top-5 text-gray-600 hover:text-gray-800"
                >
                  {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </label>
            <a
              className="text-sm font-medium text-primary hover:underline self-end"
              href="#"
            >
              Forgot Password?
            </a>

            <a
              className="text-sm font-medium italic text-gray-300 hover:underline self-end"
              href="#"
              onClick={(e) => handleNavigate(e)}
            >
              Dont have an account yet? Sign Up now!
            </a>

            <div className="flex items-center justify-center mt-6">
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-[#4A90E2] text-white text-base font-bold leading-normal tracking-[0.015em]">
                <span className="truncate">Login</span>
              </button>
            </div>
          </form>
          <ToastContainer />
        </div>
      </div>
    </>
  );
}
