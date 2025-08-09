const http = require("http");
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.end("Hello from docker!");
});

server.listen(port, ()=> {
  console.log(`Server is running at port ${port}`);
});
