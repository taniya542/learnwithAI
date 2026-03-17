import { useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (

    <div className="sidebar">

      <h2>AI Study</h2>

      <button onClick={() => navigate("/dashboard")}>
        Dashboard
      </button>

      <button onClick={() => navigate("/upload")}>
        Upload
      </button>

      <button onClick={() => navigate("/history")}>
        History
      </button>

      <button onClick={logout}>
        Logout
      </button>

    </div>

  );
}

export default Sidebar;