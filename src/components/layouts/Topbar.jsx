import { Search } from "lucide-react";

export default function TopBar({ search, setSearch }) {
  return (
    <header className="flex h-[70px] items-center justify-between border-b border-gray-300 bg-white px-8">
      <h1 className="text-xl font-bold tracking-tight text-[#111827]">
        Book Management
      </h1>
      <div className="flex items-center gap-4">
        {/*flex wrapper */}
        <div className="relative group">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-72 rounded-full border border-gray-200 bg-white pl-11 px-4 py-2 text-sm transition-all focus:border-[#2e84b3]  focus:ring-blue-200 foc outline-none"
          />
        </div>
        <button className="rounded-full bg-[#2e84b3] px-5 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-[#295f7d] ">
          + Add Book{" "}
        </button>
      </div>
    </header>
  );
}
