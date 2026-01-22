import { useEffect, useState } from "react";
import api from "../api/api";

export default function BookSetForm({ refresh }) {
  const [data, setData] = useState({
    boards: [],
    mediums: [],
    classes: [],
    years: [],
    books: [],
  });

  const [form, setForm] = useState({
    board_id: "",
    medium_id: "",
    class_id: "",
    academic_year_id: "",
    set_name: "",
    books: {},
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    api.get("/book-set/master-data").then((res) => {
      setData(res.data);
    });
  }, []);

  const toggleBook = (id) => {
    setForm((prev) => ({
      ...prev,
      books: {
        ...prev.books,
        [id]: prev.books[id] ? undefined : 1,
      },
    }));
  };

  const submit = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        ...form,
        books: Object.entries(form.books)
          .filter(([_, qty]) => qty)
          .map(([book_id, quantity]) => ({
            book_id: Number(book_id),
            quantity,
          })),
      };

      await api.post("/book-set/create", payload);
      alert("Book set created successfully!");
      setForm({
        board_id: "",
        medium_id: "",
        class_id: "",
        academic_year_id: "",
        set_name: "",
        books: {},
      });
      refresh();
    } catch (error) {
      alert("Failed to create book set");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedCount = Object.values(form.books).filter(Boolean).length;

  return (
    <div className="border border-black p-8 mb-8">
      <h2 className="text-2xl font-bold mb-6 uppercase tracking-wide">Create Book Set</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
            Set Name
          </label>
          <input
            type="text"
            value={form.set_name}
            placeholder="Enter set name"
            onChange={(e) => setForm({ ...form, set_name: e.target.value })}
            className="w-full px-4 py-2 border border-black focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
              Board
            </label>
            <select
              value={form.board_id}
              onChange={(e) => setForm({ ...form, board_id: e.target.value })}
              className="w-full px-4 py-2 border border-black focus:outline-none focus:ring-2 focus:ring-black bg-white"
            >
              <option value="">Select Board</option>
              {data.boards.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
              Medium
            </label>
            <select
              value={form.medium_id}
              onChange={(e) => setForm({ ...form, medium_id: e.target.value })}
              className="w-full px-4 py-2 border border-black focus:outline-none focus:ring-2 focus:ring-black bg-white"
            >
              <option value="">Select Medium</option>
              {data.mediums.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
              Class
            </label>
            <select
              value={form.class_id}
              onChange={(e) => setForm({ ...form, class_id: e.target.value })}
              className="w-full px-4 py-2 border border-black focus:outline-none focus:ring-2 focus:ring-black bg-white"
            >
              <option value="">Select Class</option>
              {data.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
              Academic Year
            </label>
            <select
              value={form.academic_year_id}
              onChange={(e) =>
                setForm({ ...form, academic_year_id: e.target.value })
              }
              className="w-full px-4 py-2 border border-black focus:outline-none focus:ring-2 focus:ring-black bg-white"
            >
              <option value="">Select Year</option>
              {data.years.map((y) => (
                <option key={y.id} value={y.id}>
                  {y.year_label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold uppercase tracking-wide">
              Select Books
            </label>
            {selectedCount > 0 && (
              <span className="text-sm font-semibold">
                {selectedCount} selected
              </span>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto border border-black p-4">
            <div className="space-y-2">
              {data.books.map((book) => (
                <label
                  key={book.id}
                  className={`flex items-center gap-3 p-3 border cursor-pointer ${
                    form.books[book.id]
                      ? "border-black bg-black text-white"
                      : "border-gray-300 hover:border-black"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={!!form.books[book.id]}
                    onChange={() => toggleBook(book.id)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="font-medium">
                    {book.book_name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={submit}
          disabled={isSubmitting}
          className={`w-full py-3 font-bold uppercase tracking-wide ${
            isSubmitting
              ? "bg-gray-400 text-gray-200 cursor-not-allowed"
              : "bg-black text-white hover:bg-gray-800"
          }`}
        >
          {isSubmitting ? "Creating..." : "Create Book Set"}
        </button>
      </div>
    </div>
  );
}