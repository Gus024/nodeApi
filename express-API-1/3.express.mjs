import express from 'express'
import fs from 'node:fs/promises'
// import ditto from './pkm/ditto.json' assert { type: 'json' };

// const  ditto = require('./pkm/ditto.json')
const app = express()
const PORT = process.env.PORT ?? 1234
const data = await fs.readFile('./express-API-1/pkm/ditto.json', 'utf-8')
// siempre parsear, res.json espera un object
const ditto = JSON.parse(data)

app.disable('x-powered-by')

// app.use(express.json())
app.use(['/pokemon/ditto', '/pokemon'], (req, res, next) => {
  if (req.method !== 'POST') { return next() }
  if (req.headers['content-type'] !== 'application/json') { return next() }
  let body = ''

  // escuchar el evento data
  req.on('data', chunk => {
    body += chunk.toString()
  })

  req.on('end', () => {
    const data = JSON.parse(body)
    data.timestamp = Date.now()
    // meter info en req.body
    req.body = data
    next()
  })
})

app.get('/pokemon/ditto', (req, res) => {
  res.send(ditto)
  // res.status(200).send('<h1>Mi página</h1>')
  // res.send('<h1>Mi página</h1>')
  // res.json({ message: 'Hola mundo' })
})
app.post('/pokemon', (req, res) => {
  res.status(201).json(req.body)
})

app.use((req, res) => {
  res.status(404).send('<h1>404</h1>')
})
app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`)
})

// app.post('/pokemon', (req, res) => {
//   let body = ''
//   // escuchar el evento data

//   req.on('data', chunk => {
//     body += chunk.toString()
//   })

//   req.on('end', () => {
//     const data = JSON.parse(body)
//     data.timestamp = Date.now()
//     // llamar base de datos para guardar info

//     // res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' })
//     // res.end(JSON.stringify(data))

//     res.status(201).json(data)
//   })
// })
