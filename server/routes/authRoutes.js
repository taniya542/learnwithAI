const express = require("express");
const router = express.Router();

const {
    signup,
    login,
    forgotPassword,
    resetPassword,
} = require("../controllers/authController");


// ================= SIGNUP =================
router.post("/signup", signup);


// ================= LOGIN =================
router.post("/login", login);


// ================= FORGOT PASSWORD =================
router.post("/forgot", forgotPassword);


// ================= RESET PASSWORD =================
router.post("/reset/:token", resetPassword);


module.exports = router;