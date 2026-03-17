import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function History() {

  const [notes, setNotes] = useState([]);

  const navigate = useNavigate();

  const getNotes = async () => {

    try {

      const res = await API.get("/notes/all");

      setNotes(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {
    getNotes();
  }, []);

  return (

    <>
      <Sidebar />

      <div className="page">

        <h2>History</h2>

        <div className="historyGrid">

          {notes.map((note) => (

            <div className="historyCard" key={note._id}>

              <h3>{note.title}</h3>

              <button
                onClick={() => navigate(`/note/${note._id}`)}
              >
                Open
              </button>

            </div>

          ))}

        </div>

      </div>
    </>
  );
}

export default History;