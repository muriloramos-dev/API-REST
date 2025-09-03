import pool from '../../../infra/conexao.js'

class CursoRepository {
    async findAll() {
        try {
            const [rows] = await pool.execute("SELECT * FROM cursodb.curso;")
            return rows
        } catch (error) {
            throw error
        }
    }

    async findById(id) {
        try {
            const [rows] = await pool.execute("SELECT * FROM cursodb.curso WHERE id = ?", [id])
            return rows
        } catch (error) {
            throw error
        }
    }

    async create(disciplina) {
        try {
            const [result] = await pool.execute("INSERT INTO cursodb.curso (disciplina) VALUES (?)", [disciplina])
            return result
        } catch (error) {
            throw error
        }
    }

    async update(id, disciplina) {
        try {
            const [result] = await pool.execute("UPDATE cursodb.curso SET disciplina = ? WHERE id = ?", [disciplina, id])
            return result
        } catch (error) {
            throw error
        }
    }

    async delete(id) {
        try {
            const [result] = await pool.execute("DELETE FROM cursodb.curso WHERE id = ?", [id])
            return result
        } catch (error) {
            throw error
        }
    }

    async deleteAll() {
        try {
            const [result] = await pool.execute("DELETE FROM cursodb.curso")
            return result
        } catch (error) {
            throw error
        }
    }
}

export default new CursoRepository()