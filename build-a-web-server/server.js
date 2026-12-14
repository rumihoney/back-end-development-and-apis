const http = require("http");

const server = http.createServer((request, response) => {
    console.log(request);
    response.end("wazzap");
});

server.listen(3001);
