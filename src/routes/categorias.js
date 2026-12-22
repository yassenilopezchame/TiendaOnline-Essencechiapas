const express = require('express');
const router = express.Router();
const categoriasController = require('../controllers/categoriasController');

// Ruta para listar categorías 
router.get('/', categoriasController.obtenerCategorias);

// Ruta para listar categorías
router.get('/listar', categoriasController.obtenerCategorias);

// Ruta para agregar una categoría
router.post('/agregar', categoriasController.agregarCategoria);

// Ruta para editar una categoría
router.post('/editar', categoriasController.editarCategoria); 

// Ruta para eliminar una categoría
router.get('/eliminar/:id', categoriasController.eliminarCategoria);

module.exports = router;



