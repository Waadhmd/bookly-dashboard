import { useState } from "react";
import TopBar from "./components/layouts/Topbar";
import Dashboard from "./Pages/Dashboard";
import Sidebar from "./components/layouts/Sidebar";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <TopBar search={search} setSearch={setSearch} />
          <Dashboard search={search} />
        </div>
      </div>
    </>
  );
}

export default App;
