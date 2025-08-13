const http = require('http');
const server = http.createServer((req,res)=>
{
if(req.url==='/')
{
    res.end('Welcome To our home page');
}
if(req.url === '/about')
{
    res.end('Its our abut page')
}
if(req.url==='/contact')
{
    res.end('Get our contact from here!')
}
})
server.listen(5000);