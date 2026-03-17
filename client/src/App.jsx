import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import NotePage from "./pages/NotePage";
import Upload from "./pages/Upload";
import Forgot from "./pages/Forgot";
import Reset from "./pages/Reset";
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
        <Route path="/note/:id" element={<NotePage />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/reset/:token" element={<Reset />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;