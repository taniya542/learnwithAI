import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
function Upload() {

  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  const handleUpload = async () => {

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    try {

      await API.post("/notes/upload", formData);

      alert("Uploaded");

      navigate("/dashboard");

    } catch (err) {

      console.log(err);

    }

  };

  return (
<>
  <Sidebar />

  <div className="page centerPage">
    <div className="loginCard">
      <h2>Upload PDF</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload}>
        Upload
      </button>
    </div>
  </div>
</>
  );
}

export default Upload;