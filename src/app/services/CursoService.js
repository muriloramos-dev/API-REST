import CursoRepository from '../repositries/CursoRepository.js'

class CursoService {
    async getAllCursos() {
        try {
            const cursos = await CursoRepository.findAll()
            return { success: true, data: cursos }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }

    async getCursoById(id) {
        try {
            const curso = await CursoRepository.findById(id)
            if (curso.length === 0) {
                return { success: false, error: 'Curso não encontrado', statusCode: 404 }
            }
            return { success: true, data: curso[0] }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }

    async createCurso(disciplina) {
        try {
            if (!disciplina) {
                return { success: false, error: 'Campo disciplina é obrigatório', statusCode: 400 }
            }

            const result = await CursoRepository.create(disciplina)
            return { 
                success: true, 
                data: { 
                    message: 'Curso criado',
                    id: result.insertId,
                    disciplina: disciplina
                },
                statusCode: 201
            }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }

    async updateCurso(id, disciplina) {
        try {
            if (!disciplina) {
                return { success: false, error: 'Campo disciplina é obrigatório', statusCode: 400 }
            }

            const result = await CursoRepository.update(id, disciplina)
            if (result.affectedRows === 0) {
                return { success: false, error: 'Curso não encontrado', statusCode: 404 }
            }

            return { 
                success: true, 
                data: { 
                    message: 'Curso atualizado',
                    id: id,
                    disciplina: disciplina
                }
            }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }

    async deleteCurso(id) {
        try {
            const result = await CursoRepository.delete(id)
            if (result.affectedRows === 0) {
                return { success: false, error: 'Curso não encontrado', statusCode: 404 }
            }

            return { 
                success: true, 
                data: { message: `Curso com id ${id} excluído` }
            }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }

    async deleteAllCursos() {
        try {
            const result = await CursoRepository.deleteAll()
            return { 
                success: true, 
                data: { 
                    message: 'Todos os cursos foram excluídos',
                    deletedCount: result.affectedRows
                }
            }
        } catch (error) {
            return { success: false, error: error.message }
        }
    }
}

export default new CursoService()