const http = require("http");

const server = http.createServer((req,res) => {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin","*");

    const myApiData = {
        name: "Neil",
        role: "Full Stack Developer in Training",
        status: "Backend Online",
        skills: ["HTML","CSS","JavaScript","Node.js"]
    };

    if (req.url === "/") {
        res.end(JSON.stringify(myApiData));
    }
    else if (req.url === "/name") {
        res.end(JSON.stringify(myApiData.name));
    }
    else if (req.url === "/role") {
        res.end(JSON.stringify(myApiData.role));
    }
    else if (req.url === "/status") {
        res.end(JSON.stringify(myApiData.status));
    }
    else if (req.url === "/skills") {
        res.end(JSON.stringify(myApiData.skills));
    }
    else {
        res.statusCode = 404;
        res.end(JSON.stringify({error: "ไม่พบเส้นทาง API นี่ครับ (404)"}));
    }
});

server.listen(3000, () => {
    console.log("🚀 Server ของคุณเริ่มทำงานแล้วที่ http://localhost:3000");
});