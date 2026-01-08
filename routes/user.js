const express = require("express");
const router = express.Router();

router.get("/users", (req, res) => {
    res.send("User Route working")
});

router.post("/users", (req, res) => {
    const userData = req.body;
    res.json({
        message: "User Recieved",
        data: userData
    });
});

module.exports = router;

router.get("/error", (req, res, next) => {
    const error = new Error("Test Error");
    next(error);
});