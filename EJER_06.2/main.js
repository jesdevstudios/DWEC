import { productos } from './productos.js';
import * as s from './servicio-productos.js';

const nombres = (lista) => lista.map((p) => p.nombre);

console.log('--- agregarProducto ---');
const nuevo = { nombre: 'Disco SSD', categoria: 'Accesorios', precio: 49.9, stock: 5, enOferta: false };
// Espero: 9 productos y el último con id 9 (Disco SSD)
const conNuevo = s.agregarProducto(productos, nuevo);
console.log(conNuevo.length, conNuevo.at(-1));
// Caso límite (lista vacía). Espero: un producto con id 1
console.log(s.agregarProducto([], nuevo));

console.log('--- actualizarProducto ---');
// Espero: Teclado mecánico con precio 54.9
console.log(s.obtenerProductoPorId(s.actualizarProducto(productos, '1', { precio: 54.9 }), 1));
// Caso límite (id inexistente). Espero: 8 productos, sin cambios
console.log(s.actualizarProducto(productos, 99, { precio: 1 }).length);

console.log('--- eliminarProducto ---');
// Espero: 7 productos, sin 'Alfombrilla XL'
console.log(nombres(s.eliminarProducto(productos, '8')));
// Caso límite. Espero: 8
console.log(s.eliminarProducto(productos, 99).length);

console.log('--- reponerStock ---');
// Espero: Ratón inalámbrico con stock 10
console.log(s.obtenerProductoPorId(s.reponerStock(productos, 2, 10), 2).stock);
// Caso límite (cantidad negativa). Espero: stock 0 (sin cambios)
console.log(s.obtenerProductoPorId(s.reponerStock(productos, 2, -5), 2).stock);

console.log('--- venderStock ---');
// Espero: Monitor 27" con stock 2
console.log(s.obtenerProductoPorId(s.venderStock(productos, 3, 2), 3).stock);
// Caso límite (más de las que hay). Espero: stock 4 (sin cambios)
console.log(s.obtenerProductoPorId(s.venderStock(productos, 3, 10), 3).stock);

console.log('--- alternarOferta ---');
// Espero: Teclado enOferta true
console.log(s.obtenerProductoPorId(s.alternarOferta(productos, 1), 1).enOferta);
// Caso límite (estaba en oferta). Espero: Ratón enOferta false
console.log(s.obtenerProductoPorId(s.alternarOferta(productos, '2'), 2).enOferta);

console.log('--- aplicarDescuentoCategoria ---');
// Espero: Auriculares 71.99 y Altavoces 58.5
console.log(nombres(s.filtrarPorCategoria(s.aplicarDescuentoCategoria(productos, 'Audio', 10), 'Audio')));
console.log(s.filtrarPorCategoria(s.aplicarDescuentoCategoria(productos, 'Audio', 10), 'Audio').map((p) => p.precio));
// Caso límite (150 %). Espero: precios sin cambios (79.99 y 65)
console.log(s.filtrarPorCategoria(s.aplicarDescuentoCategoria(productos, 'Audio', 150), 'Audio').map((p) => p.precio));

console.log('--- obtenerProductoPorId ---');
// Espero: el Monitor 27"
console.log(s.obtenerProductoPorId(productos, '3'));
// Caso límite. Espero: null
console.log(s.obtenerProductoPorId(productos, 99));

console.log('--- buscarProductosPorNombre ---');
// Espero: Monitor 27" y Monitor 24"
console.log(nombres(s.buscarProductosPorNombre(productos, 'monitor')));
// Caso límite (vacío). Espero: los 8
console.log(s.buscarProductosPorNombre(productos, '').length);
// Caso límite (sin coincidencias). Espero: []
console.log(s.buscarProductosPorNombre(productos, 'xyz'));

console.log('--- filtrarPorCategoria ---');
// Espero: Auriculares Bluetooth y Altavoces 2.1
console.log(nombres(s.filtrarPorCategoria(productos, 'Audio')));
// Caso límite. Espero: 8 con 'Todas' y [] con una categoría inexistente
console.log(s.filtrarPorCategoria(productos).length, s.filtrarPorCategoria(productos, 'Juguetes'));

console.log('--- productosEnOferta ---');
// Espero: Ratón inalámbrico, Auriculares Bluetooth, Monitor 24"
console.log(nombres(s.productosEnOferta(productos)));
// Caso límite. Espero: []
console.log(s.productosEnOferta([]));

console.log('--- productosAgotados ---');
// Espero: Ratón inalámbrico y Webcam HD
console.log(nombres(s.productosAgotados(productos)));
// Caso límite. Espero: []
console.log(s.productosAgotados([]));

console.log('--- ordenarProductos ---');
// Espero: Alfombrilla XL, Altavoces 2.1, Auriculares Bluetooth
console.log(nombres(s.ordenarProductos(productos, 'nombre')).slice(0, 3));
// Espero: Monitor 27", Monitor 24", Auriculares Bluetooth
console.log(nombres(s.ordenarProductos(productos, 'precio', 'desc')).slice(0, 3));
// Espero: Alfombrilla XL, Teclado mecánico, Monitor 24"
console.log(nombres(s.ordenarProductos(productos, 'stock', 'desc')).slice(0, 3));
// Caso límite (campo inválido). Espero: orden original
console.log(nombres(s.ordenarProductos(productos, 'color')).slice(0, 2));
console.table(s.ordenarProductos(productos, 'precio'));

console.log('--- contarPorCategoria ---');
// Espero: { Periféricos: 3, Monitores: 2, Audio: 2, Accesorios: 1 }
console.log(s.contarPorCategoria(productos));
// Caso límite. Espero: {}
console.log(s.contarPorCategoria([]));

console.log('--- calcularValorAlmacen ---');
// Espero: 4435.73
console.log(s.calcularValorAlmacen(productos));
// Caso límite. Espero: 0
console.log(s.calcularValorAlmacen([]));

console.log('--- calcularUnidadesTotales ---');
// Espero: 60
console.log(s.calcularUnidadesTotales(productos));
// Caso límite. Espero: 0
console.log(s.calcularUnidadesTotales([]));

console.log('--- calcularPrecioMedio ---');
// Espero: 91.42
console.log(s.calcularPrecioMedio(productos));
// Caso límite. Espero: 0
console.log(s.calcularPrecioMedio([]));

console.log('--- obtenerProductoMasCaro ---');
// Espero: Monitor 27"
console.log(s.obtenerProductoMasCaro(productos).nombre);
// Caso límite. Espero: null
console.log(s.obtenerProductoMasCaro([]));

console.log('--- resumirTienda ---');
// Espero: 8 productos, 60 unidades, 4435.73 €, media 91.42, 2 agotados, 3 en oferta, más caro Monitor 27"
console.log(s.resumirTienda(productos));
// Caso límite. Espero: todo a 0 y productoMasCaro null
console.log(s.resumirTienda([]));

console.log('--- validarProducto ---');
// Espero: []
console.log(s.validarProducto(productos, nuevo));
// Caso límite. Espero: 5 errores (nombre, categoría, precio, stock, enOferta)
console.log(s.validarProducto(productos, { nombre: '', categoria: 'Juguetes', precio: -5, stock: 2.5, enOferta: 'si' }));
// Caso límite. Espero: 1 error (nombre repetido)
console.log(s.validarProducto(productos, { ...nuevo, nombre: 'webcam hd' }));

console.log('--- ¿Datos originales intactos? ---');
console.table(productos); // deben aparecer exactamente igual que en productos.js