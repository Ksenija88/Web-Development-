import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-purple-900/40 text-white overflow-x-hidden">
      <Navbar />
      <main className="pt-0">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
