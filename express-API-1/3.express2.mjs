import express from 'express'
import fs from 'node:fs/promises'

const app = express()
const PORT = process.env.PORT ?? 1234
const data = await fs.readFile('./express-API-1/pkm/ditto.json', 'utf-8')
const ditto = JSON.parse(data)

app.disable('x-powered-by')
app.use('/pokemon', express.json())

app.get('/pokemon/ditto', (req, res) => {
  res.json(ditto)
})
app.post('/pokemon', (req, res) => {
  req.body.timestamp = Date.now()
  res.status(201).json(req.body)
})

app.use((req, res) => {
  res.status(404).send('<h1>404</h1>')
})

app.listen(PORT, () => {
  console.log(`server listening on port http://localhost:${PORT}`)
})
