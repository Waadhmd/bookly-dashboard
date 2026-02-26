import { Search, Plus } from "lucide-react";

export default function TopBar({ search, setSearch, onAddClick }) {
  return (
    <header className="flex flex-col  md:flex-row h-auto md:h-[70px]  items-center justify-between border-b border-gray-300 bg-white px-4 md:px-8 md:py-0 gap-4">
      <h1 className="text-lg md:text-xl font-bold tracking-tight text-[#111827] w-full md:w-auto text-center md:text-left">
        Book Management
      </h1>
      <div className="flex items-center gap-2 w-full md:w-auto">
        {/*flex wrapper */}
        <div className="relative group flex-1 md:w-72">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-gray-200 bg-white pl-11 px-4 py-2 text-sm transition-all focus:border-[#2e84b3]  focus:ring-blue-200 foc outline-none"
          />
        </div>
        <button
          onClick={onAddClick}
          className=" flex rounded-full bg-[#2e84b3] px-4 py-2 font-semibold text-white text-sm md:text-sm shadow-sm transition-colors hover:bg-[#295f7d] "
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Add Book</span>
        </button>
      </div>
    </header>
  );
}
