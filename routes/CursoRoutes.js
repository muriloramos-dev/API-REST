import { Router } from 'express'
import CursoController from '../src/app/contollers/CursoController.js'

const router = Router()

router.get('/cursos', CursoController.index)
router.get('/cursos/:id', CursoController.show)
router.post('/cursos', CursoController.store)
router.put('/cursos/:id', CursoController.update)
router.delete('/cursos/:id', CursoController.delete)
router.delete('/cursos', CursoController.deleteAll)

export default router