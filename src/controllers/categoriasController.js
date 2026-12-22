const express = require('express')
const app = express();
const router = express.Router();
const db = require('../config/db');


// Obtener todas las categorías
exports.obtenerCategorias = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM categorias');
        res.render('portails/categorias', { categorias: rows });
    } catch (err) {
        console.error('Error al obtener categorías:', err.message);
        res.status(500).send('Error al obtener categorías');
    }
};

// Agregar categoría
exports.agregarCategoria = async (req, res) => {
    const { nombre } = req.body;
    try {
        await db.query('INSERT INTO categorias (nombre) VALUES (?)', [nombre]);
        res.redirect('/categorias/listar');
    } catch (err) {
        console.error('Error al agregar categoría:', err.message);
        res.status(500).send('Error al agregar categoría');
    }
};

// Editar categoría
exports.editarCategoria = async (req, res) => {
    const { id_categoria, nombre } = req.body; // Obtener id_categoria y nombre del formulario

    // Consulta SQL para actualizar la categoría
    const sql = 'UPDATE categorias SET nombre = ? WHERE id_categoria = ?';

    try {
       
        await new Promise((resolve, reject) => {
            db.query(sql, [nombre, id_categoria], (err) => {
                if (err) return reject(err); 
                resolve(); 
            });
        });

        // Redirigir a la lista de categorías 
        res.redirect('/categorias/listar');
    } catch (err) {
        
        console.error('Error al editar categoría:', err.message);
        res.status(500).send('Error al editar categoría');
    }
};


// Eliminar categoría
exports.eliminarCategoria = (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM categorias WHERE id_categoria = ?';
    

    db.query(sql, [id], (err) => {
        if (err) {
            console.error('Error al eliminar categoría:', err.message);
            return res.status(500).send('Error al eliminar categoría');
        }
        // Redireccionar después de la eliminación
        res.redirect('/categorias/listar');
    });
};


/*
// Agregar una categoría
exports.agregarCategoria = (req, res) => {
    const { nombre } = req.body;
    const sql = 'INSERT INTO categorias (nombre) VALUES (?)';
    db.query(sql, [nombre], (err) => {
        if (err) throw err;
        res.redirect('/categorias');
    });
};

// Eliminar una categoría
exports.eliminarCategoria = (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM categorias WHERE id_categoria = ?';
    db.query(sql, [id], (err) => {
        if (err) throw err;
        res.redirect('/categorias');
    });
};









app.get('/listarCategorias', (_req, res) => {
    res.router('Categorias')
 })

app.get('/catinsert', (_req, res) => {
    res.router('Visualizamos Categorias')
 })

app.get('/catdelete', (_req, res) => {
    res.router('Eliminamos Categorias')
 })*/