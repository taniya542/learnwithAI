const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");


// ================= SIGNUP =================

exports.signup = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        // check user exists
        const user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword =
            await bcrypt.hash(password, salt);

        // create user
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        await newUser.save();

        res.json({
            message: "Signup successful",
        });

    } catch (error) {
        console.log(error);
    }
};



// ================= LOGIN =================

exports.login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "User not found",
            });
        }

        // check password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Wrong password",
            });
        }

        // create token
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            token,
            user,
        });

    } catch (error) {
        console.log(error);
    }
};



// ================= FORGOT PASSWORD =================

exports.forgotPassword = async (req, res) => {
    try {

        const { email } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const token =
            crypto.randomBytes(32).toString("hex");

        user.resetToken = token;
        user.resetTokenExpire =
            Date.now() + 10 * 60 * 1000;

        await user.save();

        const resetLink =
            `http://localhost:5173/reset/${token}`;

        console.log("Reset link:", resetLink);

        res.json({
            message: "Reset link generated",
        });

    } catch (error) {
        console.log(error);
    }
};



// ================= RESET PASSWORD =================

exports.resetPassword = async (req, res) => {
    try {

        const { token } = req.params;
        const { password } = req.body;

        const user = await User.findOne({
            resetToken: token,
            resetTokenExpire: {
                $gt: Date.now(),
            },
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired token",
            });
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword =
            await bcrypt.hash(password, salt);

        user.password = hashedPassword;
        user.resetToken = undefined;
        user.resetTokenExpire = undefined;

        await user.save();

        res.json({
            message: "Password updated",
        });

    } catch (error) {
        console.log(error);
    }
};