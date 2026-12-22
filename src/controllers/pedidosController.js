const db = require('../config/db');

const pedidosController = {
    crearPedido: async (req, res) => {
        const { productos, total } = req.body;

        if (!productos || productos.length === 0) {
            return res.status(400).json({ error: 'No hay productos en el carrito' });
        }

        const connection = await db.getConnection(); 
        try {
            await connection.beginTransaction();

            // Inserta el pedido en la tabla pedidos
            const [result] = await connection.execute(
                'INSERT INTO pedidos (total, estado_pedido) VALUES (?, "pendiente")',
                [total]
            );
            const idPedido = result.insertId;

            // Inserta los productos asociados al pedido
            for (const producto of productos) {
                await connection.execute(
                    'INSERT INTO detalle_pedido (id_pedido, id_producto, precio) VALUES (?, ?, ?)',
                    [idPedido, producto.id_producto, producto.precio]
                );
            }

            await connection.commit();

            res.json({ id_pedido: idPedido, message: 'Pedido creado exitosamente' });
        } catch (err) {
            await connection.rollback();
            console.error('Error al crear el pedido:', err);
            res.status(500).json({ error: 'Error al crear el pedido' });
        } finally {
            connection.release();
        }
    },



    listarPedidos: async (req, res) => {
        try {
            const query = `SELECT * FROM pedidos`;
            const [results] = await db.execute(query);
            res.render('portails/pedidos', { pedidos: results });
        } catch (err) {
            console.error(err);
            res.status(500).send('Error al obtener los pedidos');
        }
    },

    actualizarEstado: async (req, res) => {
        try {
            const { id_pedido } = req.params;
            const { estado } = req.body;
            const query = `UPDATE pedidos SET estado = ? WHERE id_pedido = ?`;
            await db.execute(query, [estado, id_pedido]);
            res.redirect('portails/pedidos');
        } catch (err) {
            console.error(err);
            res.status(500).send('Error al actualizar el estado del pedido');
        }
    },

    eliminarPedido: async (req, res) => {
        try {
            const { id_pedido } = req.params;
            const query = `DELETE FROM pedidos WHERE id_pedido = ?`;
            await db.execute(query, [id_pedido]);
            res.redirect('/pedidos');
        } catch (err) {
            console.error(err);
            res.status(500).send('Error al eliminar el pedido');
        }
    }

};


module.exports = pedidosController;
