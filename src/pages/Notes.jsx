import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

export default function Notes() {
    const [notes, setNotes] = useState([]);
    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const config = { headers: { Authorization: `Bearer ${token}` } };

    const fetchNotes = async () => {
        try {
            const res = await api.get("/notes", config);
            setNotes(res.data);
        } catch (error) {
            console.log("Error fetching notes", error);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-blue-400">My Notes</h2>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 px-4 py-2 rounded"
                >
                    Logout
                </button>
            </div>

            <NoteForm fetchNotes={fetchNotes} />
            <NoteList notes={notes} fetchNotes={fetchNotes} />
        </div>
    );
}
