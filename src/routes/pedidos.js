const express = require('express');
const router = express.Router();
const pedidosController = require('../controllers/pedidosController'); 

// Rutas para pedidos
router.post('/crear', pedidosController.crearPedido);
router.get('/', pedidosController.listarPedidos);
router.post('/actualizar/:id_pedido', pedidosController.actualizarEstado);
router.post('/eliminar/:id_pedido', pedidosController.eliminarPedido);

module.exports = router;
