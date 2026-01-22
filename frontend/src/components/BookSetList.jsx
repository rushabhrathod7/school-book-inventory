import { useEffect, useState } from "react";
import api from "../api/api";

export default function BookSetList({ reload }) {
  const [sets, setSets] = useState([]);
  const [expandedSet, setExpandedSet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get("/book-set").then((res) => {
      setSets(res.data);
      setLoading(false);
    });
  }, [reload]);

  const toggleExpand = (id) => {
    setExpandedSet(expandedSet === id ? null : id);
  };

  return (
    <div className="border border-black p-8">
      <h2 className="text-2xl font-bold mb-6 uppercase tracking-wide">
        Book Sets ({sets.length})
      </h2>

      {loading ? (
        <div className="text-center py-12">
          <p className="font-semibold">Loading...</p>
        </div>
      ) : sets.length === 0 ? (
        <div className="text-center py-12 border border-gray-300">
          <p className="font-semibold mb-2">No book sets created yet</p>
          <p className="text-sm text-gray-600">
            Create your first book set using the form above
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sets.map((set) => (
            <div key={set.book_set_id} className="border border-black">
              <div
                onClick={() => toggleExpand(set.book_set_id)}
                className="p-6 cursor-pointer hover:bg-gray-50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3">
                      {set.set_name}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-3 text-sm">
                      <span className="px-3 py-1 border border-black font-semibold">
                        {set.board}
                      </span>
                      <span className="px-3 py-1 border border-black font-semibold">
                        {set.medium}
                      </span>
                      <span className="px-3 py-1 border border-black font-semibold">
                        {set.class}
                      </span>
                      <span className="px-3 py-1 border border-black font-semibold">
                        {set.academic_year}
                      </span>
                    </div>
                    <p className="text-sm font-semibold">
                      {set.books.length} book{set.books.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="ml-4 text-2xl font-bold">
                    {expandedSet === set.book_set_id ? "−" : "+"}
                  </div>
                </div>
              </div>

              {expandedSet === set.book_set_id && (
                <div className="px-6 pb-6 border-t border-black">
                  <h4 className="text-sm font-bold mb-4 mt-4 uppercase tracking-wide">
                    Books
                  </h4>
                  <div className="space-y-2">
                    {set.books.map((book) => (
                      <div
                        key={book.book_id}
                        className="flex items-center justify-between p-3 border border-gray-300"
                      >
                        <span className="font-semibold">
                          {book.book_name}
                        </span>
                        <span className="px-3 py-1 bg-black text-white text-sm font-bold">
                          × {book.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}