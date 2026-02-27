import { Star, Eye } from "lucide-react";

export default function BookCard({ book, onView }) {
  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {book.cover ? (
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-sm">No Image Available</span>
          </div>
        )}
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => onView(book)}
            className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform"
          >
            <Eye size={16} /> View Details
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-gray-900 truncate flex-1">
            {book.title}
          </h3>
          <span className="text-indigo-600 font-bold text-sm ml-2">
            ${book.price}
          </span>
        </div>

        <p className="text-sm text-gray-500 mb-3">{book.author}</p>

        <div className="flex items-center justify-between border-t pt-3 mt-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={
                  i < Math.floor(book.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
            <span className="text-xs text-gray-400 ml-1">({book.rating})</span>
          </div>
          <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
            ISBN: {book.isbn?.split("-")[0]}...
          </span>
        </div>
      </div>
    </div>
  );
}
