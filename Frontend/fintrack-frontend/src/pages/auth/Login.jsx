import { useState, useRef, useEffect } from "react";
import { loginUser } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {

  // ✅ React Router hook for navigation
  const navigate = useNavigate();

  // ✅ Refs help directly access DOM elements
  // Used here for auto focus + keyboard navigation
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // ✅ Form state
  // Stores user input values
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // ✅ Loading state
  // Used to show loading text + disable button
  const [loading, setLoading] = useState(false);

  // ✅ Focus email input when component loads
  useEffect(() => {
    emailRef.current.focus();
  }, []);

  // ✅ Handle input changes
  // Dynamically updates state using input name
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Login handler
 // ✅ Login handler
const handleLogin = async () => {

  // ✅ Validation
  if (!form.email || !form.password) {

    toast.error("Please fill all fields");

    return;
  }

  try {

    // ✅ Start loading
    setLoading(true);

    // ✅ Call backend login API
    const loginResponse = await loginUser(form);

    // ✅ Extract token + roles
    const token = loginResponse.jwtToken;

    const roles = loginResponse.roles;

    // ✅ Check token exists
    if (!token) {

      toast.error("Token not found");

      return;
    }

    // ✅ Save token
    localStorage.setItem(
      "token",
      token
    );

    // ✅ Save roles
    localStorage.setItem(
      "roles",
      JSON.stringify(roles)
    );

    // ✅ Success message
    toast.success("Login successful");

    // =========================
    // ROLE BASED NAVIGATION
    // =========================

    // ✅ BOTH ROLES
    if (
      roles.includes("ADMIN") &&
      roles.includes("CUSTOMER")
    ) {

      navigate("/select-role");
    }

    // ✅ ADMIN ONLY
    else if (
      roles.includes("ADMIN")
    ) {

      navigate("/admin/users");
    }

    // ✅ CUSTOMER ONLY
    else {

      navigate("/dashboard");
    }

  } catch (err) {

    // ✅ Error handling
    toast.error(
      err.response?.data?.message ||
      "Login failed"
    );

  } finally {

    // ✅ Stop loading
    setLoading(false);
  }
};

  // ✅ Handle keyboard events
  // Enter on email → move to password
  // Enter on password → login
  const handleKeyDown = (e, field) => {

    if (e.key === "Enter") {

      if (field === "email") {

        // ✅ Move focus to password input
        passwordRef.current.focus();

      } else if (field === "password") {

        // ✅ Trigger login
        handleLogin();
      }
    }
  };

  return (

    // ✅ Main container
    <div className="min-h-screen flex items-center justify-center bg-[#f5efe6] px-4">

      {/* ✅ Login Card */}
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg space-y-5">

        {/* ✅ App Title */}
        <h1 className="text-3xl font-bold text-center text-[#3a3a3a]">
          FinTrackPro
        </h1>

        {/* ✅ Subtitle */}
        <p className="text-center text-[#7a7a7a]">
          Welcome back 😎
        </p>

        {/* ================= EMAIL INPUT ================= */}

        <input
          ref={emailRef} // ✅ Auto focus reference
          type="email"
          name="email"
          placeholder="Email"

          // ✅ Update form state
          onChange={handleChange}

          // ✅ Keyboard navigation
          onKeyDown={(e) => handleKeyDown(e, "email")}

          className="input w-full"
        />

        {/* ================= PASSWORD INPUT ================= */}

        <input
          ref={passwordRef} // ✅ Password field reference
          type="password"
          name="password"
          placeholder="Password"

          // ✅ Update form state
          onChange={handleChange}

          // ✅ Press Enter to login
          onKeyDown={(e) => handleKeyDown(e, "password")}

          className="input w-full"
        />

        {/* ================= LOGIN BUTTON ================= */}

        <button
          onClick={handleLogin}

          // ✅ Disable button while loading
          disabled={loading}

          className={`w-full py-3 rounded-lg text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#d4a373] hover:bg-[#c38e5d]"
          }`}
        >

          {/* ✅ Dynamic button text */}
          {loading ? "Logging in..." : "Login"}

        </button>

        {/* ================= REGISTER LINK ================= */}

        <p className="text-sm text-center text-[#7a7a7a]">

          Don’t have an account?{" "}

          <span
            className="text-[#d4a373] cursor-pointer font-medium"

            // ✅ Navigate to register page
            onClick={() => navigate("/register")}
          >
            Register
          </span>

        </p>

      </div>
    </div>
  );
};

export default Login;