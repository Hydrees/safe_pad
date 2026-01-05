import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
    const [form, setForm] = useState({ username: "", email: "", password: "" });

    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // await api.post("/auth/signup", form);
            const res = await axios.post("http://localhost:3000/auth/signup", form);
            alert("Signup sucessful! Please login.");
            navigate("/login");
        }
        catch (error) {
            console.error(error);
            alert(error.response?.data?.msg || "Signup failed");
        }
    };

    return (
        <div className="flex flex-col items-center mt-20">
            <h2 className="text-3xl font-bold mb-6 text-blue-400">Create Account</h2>

            <form onSubmit={handleSubmit} className="flex flex-col w-80 gap-4 bg-gray-800 p-6 rounded-lg shadow-lg">
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    required
                    className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                    className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                    className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-semibold transition">Sign Up</button>

                <p className="text-sm text-gray-400 mt-2 text-center">Already have an account?{" "}<span onClick={() => navigate("/login")} className="text-blue-400 hover:underline cursor-pointer">Login</span></p>
            </form>
        </div>
    )
}