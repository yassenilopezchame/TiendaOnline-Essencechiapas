const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../config/db');  

const authController = {
    // Renderiza el formulario de inicio de sesión
    getLoginPage: (req, res) => {
        res.render('login', { error: null });
    },

    // Procesa el inicio de sesión
    handleLogin: (req, res) => {
        const { correo, password } = req.body;

        // Consultar la base de datos para encontrar el usuario
        db.query('SELECT * FROM clientes WHERE correo = ?', [correo], (err, result) => {
            if (err) {
                return res.status(500).send('Error en la base de datos');
            }

            
            if (result.length === 0) {
                return res.render('login', { error: 'Credenciales incorrectas' });
            }

            // El usuario existe comparamos las contraseñas
            const user = result[0]; 

            bcrypt.compare(password, user.password, (err, isMatch) => {
                if (err) {
                    return res.status(500).send('Error al comparar las contraseñas');
                }

                if (isMatch) {
                    res.redirect('/'); //Redirige a la página del catálogo
                } else {
                    return res.render('login', { error: 'Credenciales incorrectas' });
                }
            });
        });
    }
};

module.exports = authController;





