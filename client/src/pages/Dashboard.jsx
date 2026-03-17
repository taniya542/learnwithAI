import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
function Dashboard() {

  const navigate = useNavigate();   // ✅ correct place

  const [stats, setStats] = useState({
    totalNotes: 0,
    totalSummaries: 0,
    totalQuiz: 0,
    totalFlashcards: 0,
  });

  const getStats = async () => {

    try {

      const res = await API.get("/notes/stats");

      setStats(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {
    getStats();
  }, []);

return (
  <>
    <Sidebar />

    <div className="dashboard">

      <h2>Dashboard</h2>

      <div className="cards">

        <div className="card">
          Notes
          <h3>{stats.totalNotes}</h3>
        </div>

        <div className="card">
          Summaries
          <h3>{stats.totalSummaries}</h3>
        </div>

        <div className="card">
          Quiz
          <h3>{stats.totalQuiz}</h3>
        </div>

        <div className="card">
          Flashcards
          <h3>{stats.totalFlashcards}</h3>
        </div>

      </div>

    </div>
  </>
);
}

export default Dashboard;