const http = require('http')

console.log(http)
http.createServer(function (req, res) {
    res.write("Welcome to node js ")
    res.end()
}).listen(3000,console.log("server start localhost:3000"))
