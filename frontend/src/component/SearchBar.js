"use client";
import { useState, useEffect } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { items } from "@/app/globalItem";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SearchBar({ className = "" }) {
  const router = useRouter();
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounce effect (wait 300ms after typing)
  useEffect(() => {
    const delay = setTimeout(() => {
      if (!query.trim()) {
        setResults([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      const lowerQuery = query.toLowerCase();

      const isChromaSearch =
        lowerQuery.includes("chroma") ||
        lowerQuery.includes("chromaflex") ||
        lowerQuery.includes("flex");

      const filtered = items.filter(
        (p) =>
          p.name.toLowerCase().includes(lowerQuery) ||
          p.type?.toLowerCase().includes(lowerQuery) ||
          (isChromaSearch && p.isChromaFlex === true)
      );

      setResults(filtered);
      setLoading(false);
    }, 300);

    return () => clearTimeout(delay);
  }, [query]);

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setShowSearch(false);
  };

  return (
    <div className={`relative ${className}`}>
      {!showSearch && (
        <button onClick={() => setShowSearch(true)} className="p-1">
          <FaSearch className="text-primary-333 cursor-pointer" />
        </button>
      )}

      {showSearch && (
        <div className="relative">
          {/* Search Input */}
          <div className="flex items-center border border-gray-300 rounded-full px-3 py-1 bg-white shadow-sm">
            <FaSearch className="text-gray-500 text-sm" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="ml-2 w-48 outline-none bg-transparent text-sm"
              autoFocus
            />
            <button onClick={handleClear} className="ml-2">
              <FaTimes className="text-gray-500 text-sm cursor-pointer" />
            </button>
          </div>

          {/* Dropdown */}
          {query && (
            <div className="absolute left-0 mt-2 bg-white rounded-lg shadow-lg w-full z-50 max-h-60 overflow-y-auto">
              {loading ? (
                <div className="px-4 py-3 text-sm text-gray-500">
                  Searching...
                </div>
              ) : results.length > 0 ? (
                results.map((r, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm flex flex-col"
                    onClick={() => {
                      router.push(`/collection/${r.sku}`);
                      handleClear();
                    }}
                  >
                    <span className="font-medium">
                      {r.type && (
                        <span className="text-xs text-gray-500">{r.type} </span>
                      )}
                      {r.name}
                      {r.isNew && <span> - Chromaflex</span>}
                    </span>
                  </div>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500">
                  No matching products found.
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
