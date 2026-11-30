const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
    res.json({
        name: "Neil",
        role: "Full Stack Developer in Training",
        status: "Express Server Online 🚀",
        skills: ["HTML","CSS","JavaScript","Node.js","Express.js"]
    });
});

app.listen(3000, () => {
    console.log("🚀 Express Server เริ่มทำงานแล้วที่ http://localhost:3000");
});