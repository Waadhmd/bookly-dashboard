import { LayoutDashboard, PlusCircle, Tag, Star, BookOpen } from "lucide-react";

export default function Sidebar({ setView, currentView }) {
  const menuItems = [
    {
      icon: <LayoutDashboard size={20} />,
      label: "Dashboard",
      value: "dashboard",
    },
    { icon: <PlusCircle size={20} />, label: "Add Book", value: "add-book" },
    { icon: <Tag size={20} />, label: "Categories", value: "categories" },
    { icon: <Star size={20} />, label: "Top Rated", value: "top-rated" },
  ];

  return (
    <aside className="hidden md:flex w-[240px] min-h-screen bg-white border-r border-gray-200 flex-col sticky top-0">
      <div className="h-[70px] flex items-center px-6 border-b border-gray-200">
        <span
          onClick={() => setView("dashboard")}
          className="font-bold text-[#4F46E5] cursor-pointer"
        >
          Bookly
        </span>
      </div>
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          //Check if the item is currently active
          const isActive = currentView === item.value;
          return (
            <button
              key={item.value}
              onClick={() => setView(item.value)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-[#4F46E5]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer / User Profile Placeholder */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-[#4F46E5] flex items-center justify-center font-bold text-xs">
            JD
          </div>
          <div className="text-xs">
            <p className="font-bold text-gray-900">John Doe</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
