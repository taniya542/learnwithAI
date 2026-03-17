// const express = require("express");
// const router = express.Router();
// const { generateFlashcardsForNote } = require("../controllers/notesController");
// const auth = require("../middleware/authMiddleware");
// const upload = require("../middleware/upload");
// const { generateQuizForNote } = require("../controllers/notesController");
// const {
//     uploadNote,
//     generateSummaryForNote
// } = require("../controllers/notesController");
// const { generateFlashcards } = require("../utils/aiService");

// const {
//     getAllNotesForUser,
//     getSingleNote
// } = require("../controllers/notesController");

// router.get(
//     "/all",
//     auth,
//     getAllNotesForUser
// );
// router.get(
//     "/note/:id",
//     auth,
//     getSingleNote
// );
// router.post(
//     "/upload",
//     auth,
//     upload.single("file"),
//     uploadNote
// );
// router.get(
//     "/summary/:id",
//     auth,
//     generateSummaryForNote
// );
// router.get(
//     "/quiz/:id",
//     auth,
//     generateQuizForNote
// );
// router.get(
//     "/flashcards/:id",
//     auth,
//     generateFlashcardsForNote
// );
// module.exports = router;

const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
    uploadNote,
    generateSummaryForNote,
    generateQuizForNote,
    generateFlashcardsForNote,
    getAllNotesForUser,
    getSingleNote,
    getDashboardStats
} = require("../controllers/notesController");


router.post(
    "/upload",
    auth,
    upload.single("file"),
    uploadNote
);

router.get(
    "/summary/:id",
    auth,
    generateSummaryForNote
);

router.get(
    "/quiz/:id",
    auth,
    generateQuizForNote
);

router.get(
    "/flashcards/:id",
    auth,
    generateFlashcardsForNote
);

router.get(
    "/all",
    auth,
    getAllNotesForUser
);

router.get(
    "/note/:id",
    auth,
    getSingleNote
);

router.get(
    "/stats",
    auth,
    getDashboardStats
);
module.exports = router;