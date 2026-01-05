import { useState } from "react";
import api from "../api/axios";

export default function NoteForm({ fetchNotes }) {
    const [form, setForm] = useState({ title: "", content: "" });

    const token = localStorage.getItem("token");
    const config = { headers: { Authorization: `Bearer ${token}` } };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/notes", form, config);
            setForm({ title: "", content: "" });
            fetchNotes();
        } catch (error) {
            alert("Error adding note");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-gray-800 p-5 rounded-lg shadow-lg mb-8">
            <h3 className="text-xl font-semibold mb-3 text-blue-400">Add a New Note</h3>

            <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Note title"
                required
                className="w-full mb-3 p-2 bg-gray-700 text-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                placeholder="Write your note here..."
                required
                rows="3"
                className="w-full mb-3 p-2 bg-gray-700 text-gray-100 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-semibold transition">Save Note</button>
        </form>
    );
}