import { useState } from "react";
import { mockbooks } from "../data/Mockbooks";
import BookCard from "../components/BookCard";

export default function Dashboard({ search }) {
  const [selectedBook, setSelectedBook] = useState(null);

  const filterBooks = mockbooks.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="p-6">
      {/*Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filterBooks.map((book) => (
          <BookCard key={book.id} book={book} onView={setSelectedBook} />
        ))}
      </div>
      {filterBooks.length === 0 && (
        <p className="text-gray-500 mt-6"> No books found</p>
      )}
    </div>
  );
}
