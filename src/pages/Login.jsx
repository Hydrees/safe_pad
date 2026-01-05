import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // const res = await api.post("/auth/login", form);
            const res = await api.post("/auth/login", form);

            localStorage.setItem("token", res.data.token);
            alert("login successful!");

            navigate("/note");
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.msg || "Login failed");
        }
    };

    return (
        <div className="flex flex-col items-center mt-20">
            <h2 className="text-3xl font-bold mb-6 text-green-400">Welcome Back</h2>

            <form onSubmit={handleSubmit} className="flex flex-col w-80 gap-4 bg-gray-800 p-6 rounded-lg shadow-lg">
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                    className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                    className="p-2 rounded bg-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400"
                />

                <button className="bg-green-500 hover:bg-green-600 text-white py-2 rounded font-semibold transition">Login</button>

                <p className="text-sm text-gray-400 mt-2 text-center">Don't have an account?{" "}<span onClick={() => navigate("/signup")} className="text-green-400 hover:underline cursor-pointer">Sign up</span></p>
            </form>
        </div>
    )
}