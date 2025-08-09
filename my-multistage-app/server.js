const http = require("http");
const fs = require('fs');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const content = fs.readFileSync('./public/build.txt', 'utf8');
  res.end(content);
});

server.listen(port, ()=> {
  console.log(`Server is running at port ${port}`);
});
