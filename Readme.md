# Essencechiapas - E-commerce Application

## Descripción

Essencechiapas es una aplicación de comercio electrónico que se dedica a la comercialización de cosméticos orgánicos y sustentables con ingredientes locales de Chiapas.

## Funcionalidades

- **Carrito de Compras**: Los usuarios pueden agregar productos al carrito, ver los productos añadidos y el total, y proceder a realizar el pago.
- **Pedidos**: Los pedidos realizados por los usuarios se registran en la base de datos. Los administradores pueden ver la lista de pedidos
- **Visualización de Productos**: Los productos se pueden agregar a un carrito, donde se muestra su nombre, cantidad, precio y total.

## Tecnologías Usadas

- **Node.js**: Para el backend de la aplicación.
- **Express**: Framework web para Node.js para manejar rutas y solicitudes HTTP.
- **MySQL**: Base de datos relacional para almacenar información sobre productos, pedidos y usuarios.
- **EJS**: Motor de plantillas para generar las vistas HTML dinámicamente.
- **CSS**: Estilo visual de la aplicación (con un enfoque moderno y atractivo para las tablas y botones).
- **JavaScript**: Para manejar la lógica del frontend y la interacción con la base de datos.


## Instalación

1. Navega al directorio del proyecto:

    ```bash
    cd essencechiapas
    ```
2. Instala las dependencias:

    ```bash
    npm install
    ```

3. Configura la base de datos MySQL y crea las tablas necesarias:
    - La aplicación utiliza una base de datos MySQL. Asegúrate de tener MySQL instalado y configurado correctamente.
    - Ejecuta las migraciones necesarias para crear las tablas de `productos`, `pedidos`, y `detalle_pedido` en tu base de datos.

4. Ejecuta el servidor:

    ```bash
    npm start
    ```

4. Accede a la aplicación en tu navegador en `http://localhost:[tu numero de puerto]`.

## Diseño CSS

Se ha utilizado un diseño atractivo para la tabla de pedidos, que incluye:

- Estilo moderno con colores de fondo alternos en las filas de la tabla.
- Los productos se muestran con nombre, cantidad y precio total.
- El total de cada pedido se muestra en un formato numérico adecuado con 2 decimales.
- Se incluyen botones estilizados para acciones adicionales.

## Errores y Soluciones Comunes

### Error 1: `Field 'cantidad' doesn't have a default value`
Este error ocurre cuando no se proporciona un valor para el campo `cantidad` en la base de datos. Asegúrate de que todos los campos necesarios estén siendo enviados correctamente al crear el pedido.

### Error 2: `Cannot read properties of undefined (reading 'forEach')`
Este error se produce cuando el campo `productos` no está definido o está vacío en el pedido. Asegúrate de que los productos se estén asociando correctamente con el pedido en el backend.

## Autor:
Yasseni de Jesús López Chamé 