import { useState } from "react";
import { Camera, Save, X, AlertCircle } from "lucide-react";

export default function AddBook({ onAddBook, onCancel }) {
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "Fiction",
    price: "",
    isbn: "",
    rating: "5",
    cover: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    //Basic validation logic
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.price || formData.price <= 0)
      newErrors.price = "Enter a valid price";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return; // stop submission
    }
    onAddBook({
      ...formData,
      id: Date.now(),
      price: parseFloat(formData?.price || 0),
      rating: Number(formData?.rating || 5),
    });
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden ">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900 ">Add New Book</h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>
        {/*Form */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          {/*2-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/*Title */}
            <div className="space-y-2">
              <label
                htmlFor="title"
                className="text-sm font-semibold text-gray-700"
              >
                Book Title
              </label>
              <input
                id="title"
                name="title"
                value={formData?.title}
                onChange={handleChange}
                placeholder="e.g Atomic Habits"
                className={`w-full px-4 py-2 rounded-lg border outline-none transition-all ${
                  errors.title
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 focus:ring-2 focus:ring-[#2e84b3]"
                }`}
              />
              {errors.title && (
                <p className="text-red-500 text-xs flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.title}
                </p>
              )}
            </div>
            {/*Author */}
            <div className="space-y-2">
              <label
                htmlFor="author"
                className="text-sm font-semibold text-gray-700"
              >
                Author
              </label>
              <input
                id="author"
                name="author"
                value={formData?.author}
                onChange={handleChange}
                placeholder="e.g James Clear"
                className={`w-full px-4 py-2 rounded-lg border outline-none transition-all ${
                  errors.author
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 focus:ring-2 focus:ring-[#2e84b3]"
                }`}
              />
              {errors.author && (
                <p className="text-red-500 text-xs flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.author}
                </p>
              )}
            </div>
            {/*Category dropdown */}
            <div className="space-y-2">
              <label
                htmlFor="category"
                className="text-sm font-semibold text-gray-700"
              >
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData?.category}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e84b3] outline-none"
              >
                <option>Fiction</option>
                <option>Classic</option>
                <option>Non-Fiction</option>
              </select>
            </div>
            {/*Price */}
            <div className="space-y-2">
              <label
                htmlFor="price"
                className="text-sm font-semibold text-gray-700"
              >
                Price ($)
              </label>
              <input
                id="price"
                type="number"
                step="0.01"
                name="price"
                value={formData?.price}
                onChange={handleChange}
                placeholder="19.99"
                className={`w-full px-4 py-2 rounded-lg border outline-none transition-all ${
                  errors.price
                    ? "border-red-500 bg-red-50"
                    : "border-gray-300 focus:ring-2 focus:ring-[#2e84b3]"
                }`}
              />
              {errors.price && (
                <p className="text-red-500 text-xs italic">{errors.price}</p>
              )}
            </div>
            {/* ISBN */}
            <div className="space-y-2">
              <label
                htmlFor="isbn"
                className="text-sm font-semibold text-gray-700"
              >
                ISBN
              </label>
              <input
                id="isbn"
                name="isbn"
                value={formData?.isbn}
                onChange={handleChange}
                placeholder="978-3-16-148410-0"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e84b3] outline-none"
              />
            </div>
            {/*Rating dropdown */}
            <div className="space-y-2">
              <label
                htmlFor="rating"
                className="text-sm font-semibold text-gray-700"
              >
                Rating (1-5 stars)
              </label>
              <select
                id="rating"
                name="rating"
                value={formData?.rating || "5"}
                onChange={handleChange}
                className="w-full py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e84b3] outline-none"
              >
                <option value="5">5 Stars - Amazing</option>
                <option value="4">4 Stars - Very Good</option>
                <option value="3">3 Stars - Good</option>
                <option value="2">2 Stars - Fair</option>
                <option value="1">1 Stars - Poor</option>
              </select>
            </div>
            {/* Cover Image URL */}
            <div className="space-y-2">
              <label
                htmlFor="cover"
                className="text-sm font-semibold text-gray-700"
              >
                Cover Image URL
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Camera size={16} />
                </span>
                <input
                  id="cover"
                  name="cover"
                  value={formData?.cover}
                  onChange={handleChange}
                  placeholder="https://images..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e84b3] outline-none"
                />
              </div>
            </div>
          </div>
          {/* Description - Full Width */}
          <div className="space-y-2">
            <label
              htmlFor="description"
              className="text-sm font-semibold text-gray-700"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData?.description}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2e84b3] outline-none resize-none"
              placeholder="Tell us about this book..."
            ></textarea>
          </div>
          {/* Buttons */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 bg-[#2e84b3] hover:bg-[#256a90] text-white px-8 py-2 rounded-lg font-bold shadow-md transition-all active:scale-95"
            >
              <Save size={18} /> Save Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
