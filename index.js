const http = require ('http');
const server = http.createServer((req,res)=>{
   if(req.url === '/'){
    res.writeHead(200,{'content-type':'text/plain'});
    res.end("hello from node world")
   }
   else if(req.url==='/about'){
     res.writeHead(200,{'content-type':'text/plain'});
    res.end("about us in here")
   }
})
server.listen(5000,()=>{
    console.log("server is running on 5000 port")
})