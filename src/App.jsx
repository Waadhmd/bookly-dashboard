import { useState } from "react";
import { mockbooks } from "./data/Mockbooks";
import TopBar from "./components/layouts/Topbar";
import Dashboard from "./Pages/Dashboard";
import Sidebar from "./components/layouts/Sidebar";
import AddBook from "./Pages/AddBook";
import BookDetailsDrawer from "./components/BookDetailsDrawer";

function App() {
  const [view, setView] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState(mockbooks);
  const [selectedBook, setSelectedBook] = useState(null);

  const handleAddBook = (newBook) => {
    setBooks([newBook, ...books]); //Add new book to the top
    setView("dashboard"); // switch back to grid automatically
  };

  return (
    <>
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar setView={setView} currentView={view} />
        <div className="flex-1 flex flex-col">
          <TopBar
            search={search}
            setSearch={setSearch}
            onAddClick={() => setView("add-book")}
          />
          <main className="flex-1">
            {view === "dashboard" ? (
              <Dashboard
                search={search}
                books={books}
                onViewBook={setSelectedBook} // pass this down
              />
            ) : (
              <AddBook
                onAddBook={handleAddBook}
                onCancel={() => setView("dashboard")}
              />
            )}
          </main>
        </div>
        {/*The Details View */}
        <BookDetailsDrawer
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      </div>
    </>
  );
}

export default App;
