import http from 'node:http'
import fs from 'node:fs/promises'
// import dittoJSON from './pkm/ditto.json'
let ditto = {}

const data = await fs.readFile('./express-API-1/pkm/ditto.json', 'utf-8')
// json -> object
ditto = JSON.parse(data)

const processRequest = (req, res) => {
  const { method, url } = req
  switch (method) {
    case 'GET':
      switch (url) {
        case ('/pokemon/ditto'):
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          return res.end(JSON.stringify(ditto))
        default:
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
      }
      break
    case 'POST':
      switch (url) {
        case '/pokemon': {
          let body = ''
          // escuchar el evento data
          req.on('data', chunk => {
            body += chunk.toString()
          })
          req.on('end', () => {
            const data = JSON.parse(body)
            // llamar base de datos para guardar info
            data.timestamp = Date.now()
            res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' })
            res.end(JSON.stringify(data))
          })
          break
        }
        default:
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
      }
  }
}
const server = http.createServer(processRequest)
server.listen(1234, () => {
  console.log(`server listening on port http://localhost:${server.address().port}`)
})
