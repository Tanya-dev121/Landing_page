import React, { useState } from "react";

export default function PopupForm({ open, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    class: "",
    message: "",
  });
  if (!open) return null;
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative"
      >
        <button
          onClick={onClose}
          type="button"
          className="absolute right-4 top-4 text-gray-500 hover:text-gray-900 text-2xl"
        >
          ×
        </button>
        <h2 className="text-2xl font-bold mb-4">Start Free Trial</h2>
        <input
          name="name"
          onChange={handleChange}
          placeholder="Name"
          required
          className="mb-3 w-full px-3 py-2 border rounded"
        />
        <input
          name="email"
          type="email"
          onChange={handleChange}
          placeholder="Email"
          required
          className="mb-3 w-full px-3 py-2 border rounded"
        />
        <input
          name="phone"
          onChange={handleChange}
          placeholder="Phone Number"
          required
          className="mb-3 w-full px-3 py-2 border rounded"
        />
        <input
          name="class"
          onChange={handleChange}
          placeholder="Class"
          required
          className="mb-3 w-full px-3 py-2 border rounded"
        />
        <textarea
          name="message"
          onChange={handleChange}
          placeholder="Message"
          required
          className="mb-4 w-full px-3 py-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
