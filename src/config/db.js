const mysql = require('mysql2');

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'cham2412',
    port: 3306,
    database: 'essencechiapas'
};

const pool = mysql.createPool(dbConfig);

module.exports = pool.promise(); // Para usar Promises y evitar callbacks
