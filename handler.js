const { sumRequestResponse }= require('./sum');

const requestHandler = (req,res) =>{
    console.log(req.url, req.method);
    if(req.url === '/'){
        res.setHeader('Content-Type','text/html');
        res.write(`<html>
            <head>
            <title>Web Page</title>

            </head>
            <body>
            <h1>WELCOME TO ME..</h1>
            <a href="/calculator">Calculator</a>
            </body>
            </html>`);
            return res.end();
            }
            else if(req.url.toLowerCase() === '/calculator'){
                res.setHeader('Content-Type','text/html');
                res.write(`
                    <html>
                    <head>
                    <title>
                    Calculator
                    </title>
                    </head>
                    <body>
                    <h1>Finally done</h1>
                    <form action="/calculate-result" method="POST">
                    <input type="text" placeholder="Enter Number" name = "first">
                    <input type="text" placeholder="Enter Number"
                    name="second">
                    <input type="submit"/ value="sum">
                    </form>
                    </body>
                    </html>
                    `);
                    return res.end();
            }

            else if(req.url.toLowerCase() === '/calculate-result' && req.method === "POST"){
                sumRequestResponse(req,res);
                return res.end();
            }
            res.setHeader('Content-Type','text/html');
        res.write(`<html>
            <head>
            <title>Web Page</title>
            </head>
            <body>
            <h1>404 page does not exists</h1>
            <a href="/">GO TO HOME</a>
            </body>
            </html>`);
            return res.end();
}

exports.requestHandler = requestHandler;