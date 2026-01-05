import { useState } from "react";
import api from "../api/axios";

export default function NoteList({ notes, fetchNotes }) {
    const [editNote, setEditNote] = useState(null);

    const token = localStorage.getItem("token");
    const config = { headers: { Authorization: `Bearer ${token}` } };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/notes/${id}`, config);
            fetchNotes();
        } catch (error) {
            alert("Error deleting note")
        }
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/notes/${editNote.id}`, editNote, config);
            setEditNote(null);

            fetchNotes();
        } catch (error) {
            alert("Error updating note");
        }
    };

    return (
        <div className="space-y-4">
            {notes.length === 0 ? (
                <p className="text-gray-400 text-center mt-6">You have no notes yet. Start by adding one above.</p>
            ) : (
                notes.map((note) => (
                    <div key={note.id} className="bg-gray-800 p-4 rounded-lg shadow-lg transition hover:shadow-xl">

                        {editNote?.id === note.id ?
                            (
                                <form onSubmit={handleEditSubmit} className="flex flex-col gap-2">
                                    <input
                                        value={editNote.title}
                                        onChange={(e) => setEditNote({ ...editNote, title: e.target.value })}
                                        className="bg-gray-700 text-gray-100 rounded p-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                    />

                                    <textarea
                                        value={editNote.content}
                                        onChange={(e) => setEditNote({ ...editNote, content: e.target.value })}
                                        rows="3"
                                        className="bg-gray-700 text-gray-100 rounded p-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                    />

                                    <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">Save</button>
                                </form>
                            ) : (
                                <>
                                    <h3 className="text-xl font-semibold text-blue-300">{note.title}</h3>
                                    <p className="text-gray-300 mt-1">{note.content}</p>

                                    <div className="flex gap-3 mt-3">
                                        <button onClick={() => setEditNote(note)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">Edit</button>
                                        <button onClick={() => handleDelete(note.id)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                                    </div>
                                </>
                            )}
                    </div>
                ))
            )}
        </div>
    );
}