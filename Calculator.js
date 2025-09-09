const http = require('http');
const fs = require('fs');
const PORT = 3000;
const { requestHandler }= require('./handler');

const server = http.createServer(requestHandler);

server.listen(PORT,()=>{
    console.log(`Server is started at localhost:${PORT}`);
});