const express = require('express')
const app = express();
const router = express.Router();
const multer = require('multer');
const db = require('../config/db');


// Configuración de multer para almacenar imágenes
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/img/'); // Carpeta donde se guardarán las imágenes
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}${path.extname(file.originalname)}`); 
    }
});

const img = multer({ storage });

exports.obtenerProductos = async (req, res) => {
    try {
        // Obtener productos
        const [productos] = await db.query('SELECT * FROM productos');
       //  res.render('productos', { productos, usuario: req.session.usuario });
        // Obtener categorías
        const [categorias] = await db.query('SELECT * FROM categorias');
       //  res.render('productos', { productos, usuario: req.session.usuario });

        // Renderizar la vista con productos y categorías
        res.render('portails/productos', { productos, categorias });
    } catch (err) {
        console.error('Error al obtener productos y categorías:', err.message);
        res.status(500).send('Error al obtener productos y categorías');
    }
};

exports.agregarProducto = async (req, res) => {
    const { nombre, descripcion, precio, cantidad, stock, id_categoria } = req.body;
    const imagen = req.file ? req.file.filename : null; // Nombre del archivo subido

    try {
        await db.query(
            'INSERT INTO productos (nombre, descripcion, precio, cantidad, stock, id_categoria, imagen) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nombre, descripcion, precio, cantidad, stock, id_categoria, imagen]
        );
        res.redirect('/productos/listar');
    } catch (err) {
        console.error('Error al agregar producto:', err.message);
        res.status(500).send('Error al agregar producto');
    }
};



// Editar un producto
exports.editarProducto = async (req, res) => {
    const { id } = req.params;
    try {
        const [producto] = await db.query('SELECT * FROM productos WHERE id_producto = ?', [id]);
        const [categorias] = await db.query('SELECT * FROM categorias');
        if (!producto.length) return res.status(404).send('Producto no encontrado.');
        res.render('/productos/listar', { producto: producto[0], categorias });

    } catch (err) {
        console.error('Error al cargar el producto:', err.message);
        res.status(500).send('Error al cargar el producto');
    }
};
/*
exports.editarProducto = async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, cantidad, stock, id_categoria } = req.body;
    const imagen = req.file ? req.file.filename : null;

    if (!nombre || !descripcion || !precio || !cantidad || !stock || !id_categoria) {
        return res.status(400).send('Todos los campos son obligatorios.');
    }

    try {
        const query = imagen
            ? 'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, cantidad = ?, stock = ?, id_categoria = ?, imagen = ? WHERE id_producto = ?'
            : 'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, cantidad = ?, stock = ?, id_categoria = ? WHERE id_producto = ?';
        const params = imagen
            ? [nombre, descripcion, precio, cantidad, stock, id_categoria, imagen, id]
            : [nombre, descripcion, precio, cantidad, stock, id_categoria, id];
        await db.query(query, params);
        res.redirect('/productos/listar');
    } catch (err) {
        console.error('Error al editar producto:', err.message);
        res.status(500).send('Error al editar producto');
    }
};*/
exports.mostrarEditarProducto = async (req, res) => {
    const { id } = req.params;
    try {
        const [producto] = await db.query('SELECT * FROM productos WHERE id_producto = ?', [id]);
        const [categorias] = await db.query('SELECT * FROM categorias');

        if (!producto.length) {
            return res.status(404).send('Producto no encontrado.');
        }

        res.render('portails/editarProducto', { producto: producto[0], categorias });
    } catch (err) {
        console.error('Error al cargar el producto:', err.message);
        res.status(500).send('Error al cargar el producto');
    }
};

exports.eliminarProducto = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM productos WHERE id_producto = ?', [id]);
        res.redirect('/productos/listar');
    } catch (err) {
        console.error('Error al eliminar producto:', err.message);
        res.status(500).send('Error al eliminar producto');
    }
};



exports.obtenerProductosDestacados = (req, res) => {
    req.getConnection((err, connection) => {
        if (err) {
            console.error('Error al establecer la conexión:', err.message);
            return res.status(500).send('Error de conexión con la base de datos');
        }

        // Consulta para obtener los productos destacados
        const query = 'SELECT * FROM productos ORDER BY id_producto DESC LIMIT 10';

        connection.query(query, (err, productos) => {
            if (err) {
                console.error('Error al ejecutar la consulta:', err.message);
                return res.status(500).send('Error al obtener productos destacados');
            }

            // Renderiza la vista 'home' con los productos obtenidos
            res.render('home', { title: 'Inicio', productos });
        });
    });
};


