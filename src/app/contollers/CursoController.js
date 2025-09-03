import CursoService from '../services/CursoService.js'

// index(): listar tudo
// show(): listar por id
// store(): criar dados
// update(): atualizar dados
// delete(): remover dados

class CursoController {
    async index(req, res) {
        try {
            const result = await CursoService.getAllCursos()
            
            if (result.success) {
                res.status(200).json(result.data)
            } else {
                console.log(result.error)
                res.status(500).json({ error: 'Erro interno do servidor' })
            }
        } catch (error) {
            console.log(error)
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }

    async show(req, res) {
        try {
            const { id } = req.params
            const result = await CursoService.getCursoById(id)
            
            if (result.success) {
                res.status(200).json(result.data)
            } else {
                const statusCode = result.statusCode || 500
                res.status(statusCode).json({ error: result.error })
            }
        } catch (error) {
            console.log(error)
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }

    async store(req, res) {
        try {
            const { disciplina } = req.body
            const result = await CursoService.createCurso(disciplina)
            
            if (result.success) {
                const statusCode = result.statusCode || 200
                res.status(statusCode).json(result.data)
            } else {
                const statusCode = result.statusCode || 500
                res.status(statusCode).json({ error: result.error })
            }
        } catch (error) {
            console.log(error)
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params
            const { disciplina } = req.body
            const result = await CursoService.updateCurso(id, disciplina)
            
            if (result.success) {
                res.status(200).json(result.data)
            } else {
                const statusCode = result.statusCode || 500
                res.status(statusCode).json({ error: result.error })
            }
        } catch (error) {
            console.log(error)
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params
            const result = await CursoService.deleteCurso(id)
            
            if (result.success) {
                res.status(200).json(result.data)
            } else {
                const statusCode = result.statusCode || 500
                res.status(statusCode).json({ error: result.error })
            }
        } catch (error) {
            console.log(error)
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }

    async deleteAll(req, res) {
        try {
            const result = await CursoService.deleteAllCursos()
            
            if (result.success) {
                res.status(200).json(result.data)
            } else {
                console.log(result.error)
                res.status(500).json({ error: 'Erro interno do servidor' })
            }
        } catch (error) {
            console.log(error)
            res.status(500).json({ error: 'Erro interno do servidor' })
        }
    }
}

export default new CursoController()