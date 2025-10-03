import http from 'node:http'
import fs from 'node:fs/promises'
const desirePort = process.env.port ?? 5500

const processRequest = (req, res) => {
  // console.log('request received', req.method, req.url)
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  if (req.url === '/') {
    res.statusCode = 200
    res.end('<h1>Bienvenido a mi página de inicio</h1>')
  } else if (req.url === '/u') {
    res.end('lalala')
  } else if (req.url === '/img') {
    fs.readFile('./img.png')
      .then(data => {
        res.setHeader('Content-Type', 'image/png')
        res.end(data)
      }).catch(err => {
        res.statusCode = 500
        res.end('internal error: ' + err)
      })
  }
}
const server = http.createServer(processRequest)

server.listen(desirePort, () => {
  console.log(`server listening on port http://localhost:${server.address().port}`)
})
