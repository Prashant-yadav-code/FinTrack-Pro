import { useState, useRef, useEffect } from "react";
import { registerUser } from "../../api/authApi";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      return alert("Please fill all fields");
    }

    try {
      await registerUser(form);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  // ✅ FIXED KEY HANDLER
  const handleKeyDown = (e, field) => {
    if (e.key === "Enter") {
      if (field === "name") {
        emailRef.current.focus();
      } else if (field === "email") {
        passwordRef.current.focus();
      } else if (field === "password") {
        handleRegister();
      }
    }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-[#f5efe6] px-4">
  <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg space-y-5">

    <h1 className="text-3xl font-bold text-center text-[#3a3a3a]">
      Create Account
    </h1>

    {/* NAME */}
    <input
      ref={nameRef}
      name="name"
      placeholder="Full Name"
      onChange={handleChange}
      onKeyDown={(e) => handleKeyDown(e, "name")}
      className="input w-full"
    />

    {/* EMAIL */}
    <input
      ref={emailRef}
      name="email"
      placeholder="Email"
      onChange={handleChange}
      onKeyDown={(e) => handleKeyDown(e, "email")}
      className="input w-full"
    />

    {/* PASSWORD */}
    <input
      ref={passwordRef}
      type="password"
      name="password"
      placeholder="Password"
      onChange={handleChange}
      onKeyDown={(e) => handleKeyDown(e, "password")}
      className="input w-full"
    />

    {/* BUTTON */}
    <button
      onClick={handleRegister}
      className="w-full bg-[#d4a373] text-white py-3 rounded-lg hover:bg-[#c38e5d]"
    >
      Register
    </button>

    <p className="text-sm text-center text-[#7a7a7a]">
      Already have an account?{" "}
      <span
        className="text-[#d4a373] cursor-pointer"
        onClick={() => navigate("/")}
      >
        Login
      </span>
    </p>

  </div>
</div>
  );
};

export default Register;