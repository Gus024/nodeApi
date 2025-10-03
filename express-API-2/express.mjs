import expresss from 'express'
import crypto from 'node:crypto'
import movies from './movies.json' with { type: "json"}
import cors from 'cors'
import { validateMovie, validatePartialMovie } from './schemas/movie.js'
const PORT = process.env.PORT ?? 1234
const app = expresss()
app.disable('x-powered-by')
app.use(expresss.json())
app.use(cors({
  origin: (origin, callback) => {
    const ACCEPTED_ORIGINS = [
      'http://localhost:8080',
      'http://localhost:5500',
      'http://127.0.0.1:5500'
    ]
    if (ACCEPTED_ORIGINS.includes(origin) || !origin) {
      return callback(null, true)
    }
    return callback(new Error('Not allowed by CORS'))
  }
}))
const ACCEPTED_ORIGINS = [
  'http://localhost:8080',
  'http://localhost:5500',
  'http://127.0.0.1:5500'
]

app.options('/movies/:id', (req, res) => {
  const origin = req.header('origin')
  if (ACCEPTED_ORIGINS.includes(origin) || !origin) {
    res.header('Access-Control-Allow-Origin', origin)
    res.header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE')
  }
  res.send(200)
})
//'/ab(cd)?e/'
app.get('/movies', (req, res) => {
  const origin = req.header('origin')
  if (ACCEPTED_ORIGINS.includes(origin) || !origin) {
    res.header('Access-Control-Allow-Origin', origin)
  }
  // res.header('Access-Control-Allow-Origin', '*')
  // res.json({ messaje: 'hola mundo' })
  // const url = 'https://www.themealdb.com/api/json/v1/1/meals'
  // const response = await fetch(url)
  // const data = await res.json()
  const { genre } = req.query
  if (genre) {
    const filteredMovies = movies.filter(
      movie => movie.genre.some(g => g.toLocaleLowerCase() === genre.toLocaleLowerCase())
    )
    return res.json(filteredMovies)
  }
  res.json(movies)
})
//path to regex
// /.*dev$/      /ab?   /a(b)
// app.get('/movies/:id', (req, res) => { 
//   const { id } = req.params
//   const movie = movies.find(movie => movie.id === Number(id))
//   if (movie) return res.json(movie)
//   else res.status(404).json({ message: 'Movie not found' })
// })

app.post('/movies', (req, res) => {
  // validar datos
  const resultMovie = validateMovie(req.body)
  if (resultMovie.error) {
    return res.status(400).json({ error: JSON.parse(resultMovie.error.message) })
  }
  const newMovie = {
    id: crypto.randomUUID(),
    ...resultMovie.data
  }
  // const movie = req.body
  // const newMovie = {

  //   id: crypto.randomUUID(),
  //   title: movie.title,
  //   year: movie.year,
  //   genre: movie.genre,
  //   rating: movie.rating ?? 0,
  //   director: movie.director
  // }
  movies.push(newMovie)
  res.status(201).json(newMovie)
})

app.patch('/movies/:id', (req, res) => {
  const { id } = req.params
  const resultMovie = validatePartialMovie(req.body)

  if (!resultMovie.success) {
    return res.status(400).json({ error: JSON.parse(resultMovie.error.message) })
  }

  const movieIndex = movies.findIndex(movie => movie.id === Number(id))
  if (movieIndex === -1) {
    return res.status(404).json({ message: 'Movie not found' })
  }
  const updatedMovie = {
    ...movies[movieIndex],
    ...resultMovie.data
  }
  movies[movieIndex] = updatedMovie
  return res.json(updatedMovie)
})

app.delete('/movies/:id', (req, res) => {

  const origin = req.header('origin')
  if (ACCEPTED_ORIGINS.includes(origin) || !origin) {
    res.header('Access-Control-Allow-Origin', origin)
  }

  const { id } = req.params
  const movieIndex = movies.findIndex(m => m.id === Number(id))
  if (movieIndex === -1) {
    return res.status(404).json({ message: "Movie not found" })
  }

  movies.splice(movieIndex, 1)
  return res.json({ message: "movie deleted" })
})




app.listen(PORT, () => {
  console.log(`Server on http://localhost:${PORT}`)
})
