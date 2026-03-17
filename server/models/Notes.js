const mongoose = require("mongoose");

const NotesSchema = new mongoose.Schema({

    userId: String,

    title: String,

    filePath: String,

    text: String,

    summary: String,

    quiz: Array,

    flashcards: Array,

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Notes", NotesSchema);