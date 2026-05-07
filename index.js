var http = require("http");
var dt = require("./mymodule");
http
  .createServer(function (req, res) {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("The date and time are currently: " + dt.NgayGio());
    res.end("\nHello World!");
  })
  .listen(8080);
