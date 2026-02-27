import BookCard from "../components/BookCard";

export default function Dashboard({ search, books, onViewBook }) {
  const filterBooks = books.filter(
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
          <BookCard key={book.id} book={book} onView={onViewBook} />
        ))}
      </div>
      {filterBooks.length === 0 && (
        <p className="text-gray-500 mt-6"> No books found</p>
      )}
    </div>
  );
}
