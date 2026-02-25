import { useState } from "react";
import TopBar from "./components/layouts/Topbar";
import Dashboard from "./Pages/Dashboard";

function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <div className="flex">
        {/*Sidebar will go here */}
        <div className="flex-1">
          <TopBar search={search} setSearch={setSearch} />
          <Dashboard search={search} />
        </div>
      </div>
    </>
  );
}

export default App;
