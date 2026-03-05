const http = require("http");
const url = require("url");
const querystring = require("querystring");

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url);
    const queryParams = querystring.parse(parsedUrl.query);

    const name = queryParams.name || "Unknown";
    const age = queryParams.age || "Unknown";

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Name: ${name}, Age: ${age}`);
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});

//http://localhost:3000/?name=John&age=25
