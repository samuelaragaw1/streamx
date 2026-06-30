const https = require("https");
const connect = require("connect");
const fs = require("fs");
const mime = require("mime");

const options = {
    key: fs.readFileSync("./key.pem"),
    cert: fs.readFileSync("./cert.pem")
}

const app = connect();
const server = https.createServer(options, app);
app.use('/', function(req, res, next) {
    console.log(`REQ URL: ${req.url}`);
    res.writeHead(200, {'content-type': mime.getType("./object/index.html")})
    const html = fs.createReadStream("./objects/index.html");
    html.pipe(res);
});
app.use('/index.css', function(req, res, next) {
    console.log(`REQ URL: ${req.url}`);
    res.writeHead(200, {'content-type': mime.getType("./object/index.css")})
    const html = fs.createReadStream("./objects/index.css");
    html.pipe(res);
});
server.listen(443);
console.log("server listening at port 443");
