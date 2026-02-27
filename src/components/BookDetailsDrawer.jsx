import { X, Star, Book, Hash, DollarSign, User } from "lucide-react";
export default function BookDetailsDrawer({ book, onClose }) {
  if (!book) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 background-blur-sm z-40 trnasition-opacity"
        onClick={onClose}
      >
        {/* Drawer */}
        <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-in slide-in-form-right duration-300">
          {/* Header */}
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Book Details</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          {/*Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* LARGE COVER IMAGE */}
            <div className="w-full aspect-[2/3] rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              {book.cover ? (
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">
                    No Image Available
                  </span>
                </div>
              )}
            </div>
            {/*Text Content */}
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {book.title}
                </h3>
                <div className="flex items-center gap-2 text-indigo-600 font-medium mt-1">
                  <User size={16} /> {book.author}
                </div>
              </div>
              {/* Rating Section */}

              <div className="flex items-center gap-2 bg-yellow-50 w-fit px-3 py-1 rounded-full border border-yellow-200">
                <Star size={16} className="fill-yellow-400 text-yellow-400" />
                <span className="font-bold text-yellow-700">
                  {book.rating}/5
                </span>
                <span className="text-sm text-yellow-600">(Bookly Rating)</span>
              </div>
              {/*All Data Grid */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <DetailItem
                  icon={<DollarSign size={16} />}
                  label="Price"
                  value={`$${book.price}`}
                />
                <DetailItem
                  icon={<Book size={16} />}
                  label="Category"
                  value={book.category}
                />
                <DetailItem
                  icon={<Hash size={16} />}
                  label="ISBN"
                  value={book.isbn || "N/A"}
                />
              </div>
              <div className="pt-4 border-t">
                <h4 className="font-bold text-gray-900 mb-2">Description</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {book.description ||
                    "Detailed description for this title is currently unavailable."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
// helper component for the grid
function DetailItem({ icon, label, value }) {
  return (
    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
      <div className="flex items-center gap-2 text-gray-500 text-[10px] uppercase tracking-wider mb-1">
        {icon} {label}
      </div>
      <p className="font-bold text-gray-900 text-sm">{value}</p>
    </div>
  );
}
