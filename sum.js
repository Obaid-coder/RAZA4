const sumRequestResponse = (req,res)=>{
    console.log(`In some Request Handler `, req.url);
    const body = [];

    req.on('data',chunk=>{
        body.push(chunk);
    });
    req.on('end',()=>{
        const bodySearch = Buffer.concat(body).toString();
        const params = new URLSearchParams(bodySearch);
        const bodyObj = Object.fromEntries(params);
        const result = Number(bodyObj.first) + Number(bodyObj.second);
        console.log(result);
       
    });
} 

exports.sumRequestResponse = sumRequestResponse;