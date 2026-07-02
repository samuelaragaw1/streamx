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

app.use(function(req, res, next) {
    console.log(`REQ URL: ${req.url} REQ METHOD: ${req.method}`);
    if(req.url === "/") {
        res.writeHead(200, {'content-type': mime.getType("./object/index.html")})
        const html = fs.createReadStream("./objects/index.html");
        html.pipe(res);
        next();
    }
    else if (req.url === "/index.css") {
        res.writeHead(200, {'content-type': mime.getType("./object/index.css")})
        const css = fs.createReadStream("./objects/index.css");
        css.pipe(res);
        next();
    }
    else if(req.url === "/main.js") {
        res.writeHead(200, {'content-type': mime.getType("./object/main.js")})
        const main = fs.createReadStream("./objects/main.js");
        main.pipe(res);
        next();
    }
    else if(req.url === "/images/Bodybackground.jpg") {
        res.writeHead(200, {'content-type': mime.getType("./images/Bodybackground.jpg")})
        const pic = fs.createReadStream("./images/Bodybackground.jpg");
        pic.pipe(res);
        next();
    }
    else if(req.url === "/images/fifa_logo.png") {
        res.writeHead(200, {'content-type': mime.getType("./images/fifa_logo.png")})
        const pic = fs.createReadStream("./images/fifa_logo.png");
        pic.pipe(res);
        next();
    } 
    else {
        next();
    }
});
server.listen(3000);
console.log("server listening at port 3000");
