require("dotenv").config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const userRouters = require("./routes/user");
const logger = require("./middleware/logger")

app.use(logger);
app.use(express.json());
app.use(express.static('public'));
app.set("view engine", "ejs");

app.get("/home", (req, res) => {
    res.render("home", {
        title: "Home Page",
        heading: "EJS is working",
        name: "Backend Learner"
    })
})

app.get("/", (req, res) => {
    res.send("Server is Running!");
})

app.use(userRouters);

app.listen(PORT, () => {
    console.log("Server Started on Port", PORT);
})

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(500).json({
        message: "Something went wrong"
    });
});