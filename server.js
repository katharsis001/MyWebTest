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

app.get("/hello/:name", (req, res) => {
    res.json({ message: `สวัสดีครับ คุณ ${req.params.name}! ยินดีต้อนรับสู่ Express API`});
});

app.listen(3000, () => {
    console.log("🚀 Express Server เริ่มทำงานแล้วที่ http://localhost:3000");
});