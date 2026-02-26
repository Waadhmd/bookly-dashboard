import { useState } from "react";
import { mockbooks } from "./data/Mockbooks";
import TopBar from "./components/layouts/Topbar";
import Dashboard from "./Pages/Dashboard";
import Sidebar from "./components/layouts/Sidebar";
import AddBook from "./Pages/AddBook";

function App() {
  const [view, setView] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState(mockbooks);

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
              <Dashboard search={search} books={books} />
            ) : (
              <AddBook
                onAddBook={handleAddBook}
                onCancel={() => setView("dashboard")}
              />
            )}
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
