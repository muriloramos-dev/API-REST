import express from 'express'
import cursoRoutes from './routes/CursoRoutes.js'

const app = express()

// Indicar para o express ler o body como json
app.use(express.json())

// Usar as rotas de curso
app.use(cursoRoutes)

export default app
