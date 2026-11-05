const express = require("express")
const router = express.Router()

const rotaInicial = (req, res) => {
    res.json("Back-end respondendo")
}

const Usuario = require('../src/controllers/usuario')
const Consumo = require('../src/controllers/consumo')

router.post('/usuario/cadastrar', Usuario.cadastrar)
router.post('/consumos/cadastrar', Consumo.cadastrar)

router.get('/usuario/listar', Usuario.listar)
router.get('/consumos/listar', Consumo.listar)



module.exports = router