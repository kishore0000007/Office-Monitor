 import { Search, X } from "lucide-react";

export default function SearchBar({
  search,
  setSearch,
  filter,
  setFilter,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">

      {/* Search Box */}
      <div className="relative flex-1">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search devices..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            h-12
            pl-12
            pr-12
            rounded-xl
            border
            border-gray-300
            bg-white/70
            backdrop-blur-lg
            shadow-sm
            focus:ring-4
            focus:ring-blue-300
            focus:border-blue-500
            outline-none
            transition-all
            duration-300
          "
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-500 transition"
          >
            <X size={18} />
          </button>
        )}

      </div>

      {/* Filter */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="
          h-12
          min-w-42.5
          rounded-xl
          border
          border-gray-300
          bg-white/70
          backdrop-blur-lg
          shadow-sm
          px-4
          outline-none
          focus:ring-4
          focus:ring-blue-300
          focus:border-blue-500
          transition-all
          duration-300
        "
      >
        <option value="all">📦 All Devices</option>
        <option value="light">💡 Lights</option>
        <option value="fan">🌀 Fans</option>
      </select>

    </div>
  );
}