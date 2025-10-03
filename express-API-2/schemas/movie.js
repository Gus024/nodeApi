import z from 'zod'
const movieSchema = z.object({
    title: z.string({
        invalid_type_error: 'Movie title must be a string',
        required_error: "Movie title is required"
    }),
    year: z.number().int().positive().min(1900).max(2025),
    genre: z.array(
        z.enum(["Acción", "Comedia", "Thriller", "Ciencia Ficción", "Romance"]),
        {
            required_error: 'Movie is required',
            invalid_type_error: 'Movie genre must be an array of enum Genre'
        }),
    rate: z.number().min(0).max(10).default(5),
    director: z.string(),
})

export function validateMovie(object) {
    //return movieSchema.parse(object)
    return movieSchema.safeParse(object)
}

export function validatePartialMovie(object) {
    return movieSchema.partial().safeParse(object)
}
