require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.generateSummary = async (text) => {

    try {

        const model = genAI.getGenerativeModel({
            model: "gemini-3-flash-preview",
        });

        const prompt = `Summarize this text:\n${text}`;

        const result = await model.generateContent(prompt);

        const response = await result.response;

        return response.text();

    } catch (error) {

        console.log("GEMINI ERROR:", error);

        return "Summary failed";

    }

};
exports.generateQuiz = async (text) => {

    try {

        const model = genAI.getGenerativeModel({
            model:"gemini-3-flash-preview",
        });

        const prompt = `
Create quiz questions.

Return ONLY JSON:

[
 { "question": "...", "answer": "..." }
]

Text:
${text}
`;

        const result = await model.generateContent(prompt);

        const response = await result.response;

        const output = response.text();

        try {
            return JSON.parse(output);
        } catch {
            return [];
        }

    } catch (err) {

        console.log(err);

        return [];

    }

};

exports.generateFlashcards = async (text) => {

    try {

        const model = genAI.getGenerativeModel({
            model: "gemini-3-flash-preview",
        });

        const prompt = `
Create flashcards from this text.

Return ONLY JSON in this format:

[
 { "question": "...", "answer": "..." },
 { "question": "...", "answer": "..." }
]

Text:
${text}
`;

        const result = await model.generateContent(prompt);

        const response = await result.response;

        const output = response.text();

        console.log("FLASH RAW:", output);

        try {
            return JSON.parse(output);
        } catch {
            return [];
        }

    } catch (err) {

        console.log(err);

        return [];

    }

};