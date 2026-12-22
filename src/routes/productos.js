const express = require('express');
const path = require('path'); 
const multer = require('multer');
const productosController = require('../controllers/productosController');
//const { obtenerProductos, agregarProducto, editarProducto, eliminarProducto } = require('../controllers/productosController');
//const { verificarSesion, verificarAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();

// Configuración de almacenamiento con Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        
        cb(null, path.join(__dirname, '../public/img'));
    },
    filename: (req, file, cb) => {
        // Nombre único para evitar conflictos
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const img = multer({ storage });

// Rutas
router.get('/', productosController.obtenerProductos);
router.get('/listar', productosController.obtenerProductos);
router.post('/agregar', img.single('imagen'), productosController.agregarProducto);
// router.post('/editar', img.single('imagen'), productosController.editarProducto);
router.get('/editarProducto/:id', productosController.mostrarEditarProducto);
router.post('/editarProducto/:id', img.single('imagen'), productosController.editarProducto);

//router.post('/editarProducto/:id', img.single('imagen'), productosController.editarProducto);
router.get('/eliminar/:id', productosController.eliminarProducto);



// Ruta para listar productos
//router.get('/listar', verificarSesion, obtenerProductos);

// Ruta para agregar un producto (solo admins)
/*router.get('/', obtenerProductos);
router.post('/agregar', verificarSesion, verificarAdmin, agregarProducto);
router.post('/editar/:id', verificarSesion, verificarAdmin, editarProducto);
router.post('/eliminar/:id', verificarSesion, verificarAdmin, eliminarProducto);
*/

module.exports = router;