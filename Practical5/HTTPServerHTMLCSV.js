const http = require("http");
const fs = require("fs");
const path = require("path");

http.createServer((req, res) => {
    let file = "index.html";
    let type = "text/html";

    if (req.url === "/data.csv") {
        file = "data.csv";
        type = "text/csv";
    }

    fs.readFile(path.join(__dirname, file), (err, data) => {
        if (err) {
            res.writeHead(404);
            return res.end("Not Found");
        }
        res.writeHead(200, { "Content-Type": type });
        res.end(data);
    });
}).listen(3000, () => console.log("Running on 3000"));
