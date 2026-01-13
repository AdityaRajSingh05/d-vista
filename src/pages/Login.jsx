import { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { FiEye, FiEyeOff } from 'react-icons/fi';
import logo from '../assets/logo.png';
import { api } from "../services/governanceApi";

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e)=>{
        const {name, value} = e.target;
        setFormData((prevState)=>({
            ...prevState,
            [name]: value
        }))
    }

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (formData.password.length < 7) {
    setError("Password must be at least 7 characters long.");
    return;
  }

  try {
    const result = await api.post("/auth/login", formData);
    console.log("Login response:", result);

    if (result.status === 200) {
      const { jwt, email } = result.data;
      localStorage.setItem("token", jwt);
      localStorage.setItem("userEmail", email);
      navigate("/dashboard");
    }
  } catch (err) {
    console.error("Login error:", err);
    setError(err.message || "Login failed. Please try again.");
  }
};

        return (
        <div className="relative flex items-center justify-center min-h-screen px-4 overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-700 to-pink-500">
            {/* Decorative Background Elements (hidden on mobile) */}
            <div className="absolute hidden left-10 bottom-10 opacity-20 md:block">
                <svg width="120" height="80">
                    <rect x="10" y="30" width="20" height="40" fill="#fff" />
                    <rect x="40" y="20" width="20" height="50" fill="#fff" />
                    <rect x="70" y="10" width="20" height="60" fill="#fff" />
                </svg>
            </div>
            <div className="absolute hidden right-10 top-10 opacity-20 md:block">
                <svg width="100" height="100">
                    <path d="M10 90 L50 10 L90 90" stroke="#fff" strokeWidth="2" fill="none" />
                </svg>
            </div>

            {/* Login Card */}
            <div className="w-full max-w-md p-6 bg-white shadow-2xl rounded-xl sm:max-w-lg sm:p-8 lg:p-10">
                {/* Logo */}
                <div className="flex items-center justify-center mb-6">
                    <img src={logo} alt="DataVista" className="h-14 w-auto" />
                </div>

                {/* Header */}
                <h2 className="mb-2 text-2xl font-bold text-center text-gray-800 sm:text-3xl lg:text-4xl">
                    Welcome Back
                </h2>
                <p className="mb-6 text-sm text-center text-gray-500 sm:text-base">
                    Please Login to your account
                </p>

                {/* Error Message */}
                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-700 text-center">{error}</p>
                    </div>
                )}


                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block mb-1 text-sm text-gray-700 font-medium">
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            value={formData.email}
                            // onChange={(e) => setEmail(e.target.value)}
                            onChange={handleChange}
                            autoComplete="off"
                            placeholder="you@datavista.com"
                            className="w-full px-4 py-2 text-gray-800 placeholder-gray-400 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                            aria-label="Email Address"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block mb-1 text-sm text-gray-700 font-medium">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                //type={showPassword ? "text" : "password"}
                                type="password"
                                name="password"
                                id="password"
                                value={formData.password}
                                autoCapitalize="off"
                                // onChange={(e) => setPassword(e.target.value)}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 pr-10 text-gray-800 placeholder-gray-400 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                                aria-label="Password"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 font-semibold text-white transition duration-300 bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                        Login
                    </button>
                </form>


            </div>
        </div>
    );
};

export default Login;

