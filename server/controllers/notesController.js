const Notes = require("../models/Notes");
const fs = require("fs");
const pdfParse = require("pdf-parse");

const { generateSummary } = require("../utils/aiService");


// ======================
// UPLOAD NOTE
// ======================

// exports.uploadNote = async (req, res) => {

//     try {

//         const Notes = require("../models/Notes");
//         const fs = require("fs");
//         const pdfParse = require("pdf-parse");

//         if (!req.file) {
//             return res.status(400).json({
//                 message: "No file uploaded"
//             });
//         }

//         if (!req.user) {
//             return res.status(401).json({
//                 message: "User not found"
//             });
//         }

//         const filePath = req.file.path;

//         const dataBuffer = fs.readFileSync(filePath);

//         let text = "";

//         try {

//             const data = await pdfParse(dataBuffer);

//             text = data.text;

//             console.log("PDF TEXT LENGTH:", text.length);

//         } catch (err) {

//             console.log("PDF ERROR:", err);

//             text = "";

//         }

//         const note = new Notes({
//             userId: req.user.id,
//             title: req.file.originalname,
//             filePath,
//             text,
//             quiz: [],
//             flashcards: []
//         });

//         await note.save();

//         res.json({
//             message: "File uploaded",
//             note
//         });

//     } catch (err) {

//         console.log("UPLOAD ERROR:", err);

//         res.status(500).json({
//             message: "Upload error"
//         });

//     }

// };

exports.uploadNote = async (req, res) => {

    try {

        const filePath = req.file.path;

        const dataBuffer = fs.readFileSync(filePath);

        const pdfData = await pdfParse(dataBuffer);

        const text = pdfData.text;

        const note = new Notes({

            userId: req.user.id,   // IMPORTANT

            title: req.file.originalname,

            filePath,

            text,

            summary: "",

            quiz: [],

            flashcards: []

        });

        await note.save();

        res.json(note);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Upload error"
        });

    }

};
// ======================
// GENERATE SUMMARY
// ======================

exports.generateSummaryForNote = async (req, res) => {

    try {

        const noteId = req.params.id;

        const note = await Notes.findById(noteId);

        if (!note) {
            return res.json({
                message: "Note not found"
            });
        }

        if (!note.text || note.text.length === 0) {
            return res.json({
                message: "No text in note"
            });
        }

        const summary = await generateSummary(note.text);

        note.summary = summary;

        await note.save();

        res.json({
            summary
        });

    } catch (err) {

        console.log("SUMMARY ERROR:", err);

        res.status(500).json({
            message: "Summary error"
        });

    }

};

const { generateQuiz } = require("../utils/aiService");


exports.generateQuizForNote = async (req, res) => {

    try {

        const noteId = req.params.id;

        const note = await Notes.findById(noteId);

        if (!note) {
            return res.json({ message: "Note not found" });
        }

        const quizText = await generateQuiz(note.text);

        note.quiz = quizText;

        await note.save();

        res.json({
            quiz: quizText
        });

    } catch (err) {

        console.log("QUIZ ERROR:", err);

        res.status(500).json({
            message: "Quiz error"
        });

    }

};

const { generateFlashcards } = require("../utils/aiService");
exports.generateFlashcardsForNote = async (req, res) => {

    try {

        const noteId = req.params.id;

        const note = await Notes.findById(noteId);

        if (!note) {
            return res.json({
                message: "Note not found"
            });
        }

        const flash = await generateFlashcards(note.text);

        note.flashcards = flash;

        await note.save();

        res.json({
            flashcards: flash
        });

    } catch (err) {

        console.log("FLASH ERROR:", err);

        res.status(500).json({
            message: "Flashcard error"
        });

    }

};

const mongoose = require("mongoose");

exports.getAllNotesForUser = async (req, res) => {

    try {

        console.log("REQ USER:", req.user);

        const userId = req.user.id;

        console.log("USER ID FROM TOKEN:", userId);

        const notes = await Notes.find({
            userId: userId
        });

        console.log("FOUND NOTES:", notes);

        res.json(notes);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Error"
        });

    }

};
exports.getSingleNote = async (req, res) => {

    try {

        const noteId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.json({
                message: "Invalid note id"
            });
        }

        const note = await Notes.findById(noteId);

        if (!note) {
            return res.json({
                message: "Note not found"
            });
        }

        res.json(note);

    } catch (err) {

        console.log("GET NOTE ERROR:", err);

        res.status(500).json({
            message: "Error"
        });

    }

};

exports.getDashboardStats = async (req, res) => {

    try {

        const userId = req.user.id;

        const notes = await Notes.find({ userId });

        const totalNotes = notes.length;

        let totalSummaries = 0;
        let totalQuiz = 0;
        let totalFlashcards = 0;

        notes.forEach(note => {

            if (note.summary && note.summary.length > 0)
                totalSummaries++;

            if (note.quiz && note.quiz.length > 0)
                totalQuiz++;

            if (note.flashcards && note.flashcards.length > 0)
                totalFlashcards++;

        });

        res.json({
            totalNotes,
            totalSummaries,
            totalQuiz,
            totalFlashcards
        });

    } catch (err) {

        console.log("DASHBOARD ERROR:", err);

        res.status(500).json({
            message: "Dashboard error"
        });

    }

};