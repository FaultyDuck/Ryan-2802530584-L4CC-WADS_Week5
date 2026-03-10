'use client';

import { useState, useEffect } from "react";

interface Assignment {
  id: number;
  title: string;
  description: string;
}

export default function Home() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('assignments');
    if (saved) {
      setAssignments(JSON.parse(saved));
    }
  }, []);

  // persist whenever assignments change
  useEffect(() => {
    localStorage.setItem('assignments', JSON.stringify(assignments));
  }, [assignments]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId !== null) {
      setAssignments((prev) =>
        prev.map((a) =>
          a.id === editingId ? { ...a, title, description } : a
        )
      );
    } else {
      setAssignments((prev) => [
        ...prev,
        { id: Date.now(), title, description },
      ]);
    }

    resetForm();
  };

  const handleEdit = (a: Assignment) => {
    setTitle(a.title);
    setDescription(a.description);
    setEditingId(a.id);
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this assignment?')) {
      setAssignments((prev) => prev.filter((a) => a.id !== id));
      if (editingId === id) resetForm();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-xl bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Assignment Tracker</h1>

        <form onSubmit={handleSubmit} className="mb-6">
          <div className="mb-4">
            <label className="block font-medium mb-1">Title</label>
            <input
              className="w-full border px-3 py-2 rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium mb-1">Description</label>
            <textarea
              className="w-full border px-3 py-2 rounded"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {editingId !== null ? "Update" : "Add"} Assignment
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="ml-2 text-gray-600"
            >
              Cancel
            </button>
          )}
        </form>

        <ul>
          {assignments.map((a) => (
            <li
              key={a.id}
              className="border-b py-2 flex justify-between items-start"
            >
              <div>
                <div className="font-semibold">{a.title}</div>
                {a.description && (
                  <div className="text-gray-600">
                    {a.description}
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(a)}
                  className="text-blue-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(a.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
          {assignments.length === 0 && (
            <li className="text-gray-500">No assignments yet</li>
          )}
        </ul>
      </div>
    </div>
  );
}
