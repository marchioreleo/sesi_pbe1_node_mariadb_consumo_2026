const con = require('../db')

const cadastrar = (req, res) => {
    const {usuarioId, local, equipamento, consumoKwh, mesReferencia, status} = req.body
    try {
        const query = 'INSERT INTO consumo (usuarioId, local, equipamento, consumoKwh, mesReferencia, status) VALUES (?, ?, ?, ?, ?, ?);'
        con.query(query, [usuarioId, local, equipamento, consumoKwh, mesReferencia, status], (err, results) => {
            if (err) {
                console.error(err)
                res.status(500).json({ error: 'Erro ao cadastrar consumo'})
            } else {
                const novoConsumo = req.body
                novoConsumo.id = results.insertId
                res.status(201).json({ message: 'Consumo cadastrado com sucesso', user: novoConsumo})
            }
        })
    } catch (error) {
        console.error(error)
        res.status(400).json({ error: 'Erro ao cadastrar usuario', details: 'Informe {usuarioId, local, equipamento, consumoKwh, mesReferencia, status}'})
    }
}

const listar = (req, res) => {
    const query = 'select * from consumo;'
    con.query(query, (err, results) => {
        if (err) {
            console.error(err)
            res.status(500).json({ error: 'Erro ao buscar usuarios'})
        } else {
            res.json(results)
        }
    })
}

module.exports = {
    cadastrar,
    listar
}