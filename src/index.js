const express = require('express');
const session = require('express-session');
const morgan = require('morgan');
const path = require('path');
const mysql = require('mysql2');
const multer = require('multer');
const img = multer({ dest: 'uploads/' });
// const authRoutes = require('./routes/auth');
//const { ensureAuthenticated, ensureAdmin } = require('./middlewares/authMiddleware');
const { ensureAuthenticated, ensureAdmin } = require('./middlewares/authMiddleware');

const myConn = require('express-myconnection');

// Inicializar la aplicación
const app = express();
const port = 5000;

// Configuración de sesiones
app.use(session({
    secret: 'mi-secreto-seguro', 
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } 
}));

// Configurar vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(morgan('dev')); 
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//Configuración de conexión a MySQL
app.use(myConn(mysql, {
    host: 'localhost',
    user: 'root',
    password: 'cham2412',
    port: 3306,
    database: 'essencechiapas'
}, 'single'));

// Rutas
const categoriasRoutes = require('./routes/categorias');
const productosRoutes = require('./routes/productos');
const productosController = require('./controllers/productosController');

// Configuración de rutas
app.use('/categorias', categoriasRoutes);
app.use('/productos', productosRoutes);

const authRoutes = require('./routes/auth'); 
app.use('/auth', authRoutes);

const carritoRoutes = require('./routes/carrito');
app.use('/carrito', carritoRoutes);

const pedidosRoutes = require('./routes/pedidos');
app.use('/pedidos', pedidosRoutes);

// Ruta principal
app.get('/', productosController.obtenerProductosDestacados);

// Manejo de errores
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('¡Algo salió mal!');
});

app.use((req, res) => {
    res.status(404).send('Ruta no encontrada');
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
