const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req);
  if (req.url === '/') {
    res.end('Welcome to our homepage');
    return;
  } else if (req.url === '/about') {
    res.end('This is the about page');
    return;
  }

  res.end(`
        <h1>Ooops...</h1>
        <p>Requested URL does not exist</p>
        <a href="/">Back</a>
        `);
});

server.listen(5001);
