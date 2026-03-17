// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// app.use(cors());
// app.use(express.json());


// const authRoutes = require("./routes/authRoutes");
// const auth = require("./middleware/authMiddleware");

// app.use("/api/auth", authRoutes);
// const notesRoutes = require("./routes/notesRoutes");

// app.use("/api/notes", notesRoutes);
// app.get("/api/test", auth, (req, res) => {
//     res.json({
//         message: "Protected route",
//         user: req.user
//     });
// });

// app.use("/api/auth", authRoutes);

// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log("MongoDB connected"))
// .catch(err => console.log(err));

// app.get("/", (req, res) => {
//     res.send("API running");
// });

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const crypto = require("crypto");
const User = require("./models/User");
app.use(cors());
app.use(express.json());


// routes
const authRoutes = require("./routes/authRoutes");
const notesRoutes = require("./routes/notesRoutes");

// middleware
const auth = require("./middleware/authMiddleware"); // ✅ correct


// routes use
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);


// test protected route
app.get("/api/test", auth, (req, res) => {
    res.json({
        message: "Protected route",
        user: req.user
    });
});


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));


app.get("/", (req, res) => {
    res.send("API running");
});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});


exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ msg: "User not found" });
  }

  const token = crypto.randomBytes(32).toString("hex");

  user.resetToken = token;
  user.resetTokenExpire = Date.now() + 10 * 60 * 1000;

  await user.save();

  const resetLink =
    `http://localhost:5173/reset/${token}`;

  console.log("Reset link:", resetLink);

  res.json({ msg: "Reset link generated", resetLink });
};
exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const user = await User.findOne({
    resetToken: token,
    resetTokenExpire: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ msg: "Invalid or expired" });
  }

  user.password = password;
  user.resetToken = undefined;
  user.resetTokenExpire = undefined;

  await user.save();

  res.json({ msg: "Password updated" });
};