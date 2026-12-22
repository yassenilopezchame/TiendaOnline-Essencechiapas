document.addEventListener('DOMContentLoaded', () => {
    const carritoId = 1; // Cambia esto para identificar al carrito del usuario
    cargarCarrito();

    // Función para cargar los productos del carrito
    async function cargarCarrito() {
        const response = await fetch(`/carrito/${carritoId}`);
        const data = await response.json();
        
        const carritoDiv = document.getElementById('productos-carrito');
        carritoDiv.innerHTML = '';
        let total = 0;

        data.forEach(producto => {
            total += producto.subtotal;
            const div = document.createElement('div');
            div.className = 'producto-carrito';
            div.innerHTML = `
                <p>${producto.nombre} (x${producto.cantidad}) - $${producto.subtotal.toFixed(2)}</p>
                <button onclick="eliminarDelCarrito(${producto.id_producto})">Eliminar</button>
            `;
            carritoDiv.appendChild(div);
        });

        document.getElementById('total').innerText = total.toFixed(2);
    }

    // Función para agregar productos al carrito
    window.añadirAlCarrito = async (idProducto) => {
        const response = await fetch(`/carrito/${carritoId}/agregar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_producto: idProducto, cantidad: 1 }),
        });

        if (response.ok) {
            alert('Producto añadido al carrito.');
            cargarCarrito();
        }
    };

    // Función para eliminar productos del carrito
    window.eliminarDelCarrito = async (idProducto) => {
        const response = await fetch(`/carrito/${carritoId}/eliminar`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_producto: idProducto }),
        });

        if (response.ok) {
            alert('Producto eliminado del carrito.');
            cargarCarrito();
        }
    };

    // Simulación de pago
    document.getElementById('btn-pagar').addEventListener('click', async () => {
        const response = await fetch(`/api/carrito/${carritoId}/pagar`, { method: 'POST' });
        if (response.ok) {
            alert('Pago realizado con éxito.');
            cargarCarrito(); // Actualizar carrito
        }
    });
});
