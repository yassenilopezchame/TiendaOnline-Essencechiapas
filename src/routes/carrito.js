const express = require('express');
const router = express.Router();
const path = require('path'); 

// Ruta para renderizar la página del carrito
router.get('/', (req, res) => {
    res.render('portails/carrito');
  });

module.exports = router;
