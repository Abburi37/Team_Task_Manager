const express = require("express");
console.log("***** authRoutes.js LOADED *****");

const router = express.Router();

const {
  signup,
  login,
} = require("../controllers/authControllers");

router.post("/signup", signup);
router.post("/login", login);

router.get("/test", (req, res) => {
  res.json({ message: "Auth route is working" });
});

module.exports = router;