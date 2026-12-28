
const express = require("express");
const router = express.Router();

const {
    signup,
    verifyEmail,
    resendOtp,
    login,
    forgotPassword,
    changePassword,
    logout
} = require("../controllers/authController");

router.post("/signup", signup);
router.post("/verify-email", verifyEmail);
router.post("/resend-otp", resendOtp);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/change-password", changePassword);
router.post("/logout", logout);

module.exports = router;
