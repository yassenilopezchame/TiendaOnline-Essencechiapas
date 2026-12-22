/*
const express = require('express');
const router = express.Router();
const categoriasController = require('../controllers/categoriasController');

// Ruta para listar categorías (por defecto)
router.get('/', categoriasController.obtenerCategorias);
*/

// src/routes/auth.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta para mostrar el formulario de inicio de sesión
router.get('/login', authController.getLoginPage);

router.get('/', (req, res) => {
    res.redirect('/auth/login');
});
// Ruta para procesar el inicio de sesión
router.post('/login', authController.handleLogin);

// router.get('/home', productosController.obtenerProductosDestacados);


// Ruta para mostrar el formulario de registro




module.exports = router;
