import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function NotePage() {

  const { id } = useParams();

  const [note, setNote] = useState(null);
  const [tab, setTab] = useState("summary");
  const [loading, setLoading] = useState(false);

  const getNote = async () => {

    const res = await API.get(`/notes/note/${id}`);

    setNote(res.data);
  };

  const generateSummary = async () => {

    setLoading(true);

    await API.get(`/notes/summary/${id}`);

    await getNote();

    setLoading(false);
  };

  const generateQuiz = async () => {

    setLoading(true);

    await API.get(`/notes/quiz/${id}`);

    await getNote();

    setLoading(false);
  };

  const generateFlashcards = async () => {

    setLoading(true);

    await API.get(`/notes/flashcards/${id}`);

    await getNote();

    setLoading(false);
  };

  useEffect(() => {
    getNote();
  }, []);

  if (!note) return <p>Loading...</p>;

  return (
    <>
      <Sidebar />

      <div className="page">

        <h2>{note.title}</h2>

        <div className="noteCard">

          <div className="tabs">

            <button onClick={() => setTab("summary")}>
              Summary
            </button>

            <button onClick={() => setTab("quiz")}>
              Quiz
            </button>

            <button onClick={() => setTab("flashcards")}>
              Flashcards
            </button>

          </div>

          <div className="tabContent">

            {/* ✅ LOADER */}
            {loading && (
              <div className="loader">
                Generating...
              </div>
            )}

            {/* SUMMARY */}
            {tab === "summary" && (
              <>
                <button
                  className="genBtn"
                  onClick={generateSummary}
                >
                  Generate Summary
                </button>

                <p>{note.summary}</p>
              </>
            )}

            {/* QUIZ */}
            {tab === "quiz" && (
              <>
                <button
                  className="genBtn"
                  onClick={generateQuiz}
                >
                  Generate Quiz
                </button>

                <div>

                  {Array.isArray(note.quiz) &&
                    note.quiz.map((q, i) => (

                      <div key={i} className="quizCard">

                        <b>Q:</b> {q.question}
                        <br />
                        <b>A:</b> {q.answer}

                      </div>

                    ))}

                </div>
              </>
            )}

            {/* FLASHCARDS */}
            {tab === "flashcards" && (
              <>
                <button
                  className="genBtn"
                  onClick={generateFlashcards}
                >
                  Generate Flashcards
                </button>

                <div className="flashGrid">

                  {Array.isArray(note.flashcards) &&
                    note.flashcards.map((card, i) => (

                      <div className="flashCard" key={i}>

                        <div className="flashInner">

                          <div className="flashFront">
                            {card.question}
                          </div>

                          <div className="flashBack">
                            {card.answer}
                          </div>

                        </div>

                      </div>

                    ))}

                </div>
              </>
            )}

          </div>

        </div>

      </div>
    </>
  );
}

export default NotePage;