import { CATEGORIAS } from './productos.js';

// ───────── Funciones auxiliares (NO se exportan) ─────────

const mismoId = (a, b) => Number(a) === Number(b);
const redondear = (n) => Math.round(n * 100) / 100;
const normalizar = (t) =>
  String(t).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const esCantidadValida = (c) => Number.isInteger(c) && c > 0;

// ───────── CAMBIAR ─────────

/**
 * Añade un producto nuevo. Le asigna un id automático (el mayor id existente + 1).
 * No valida: la app debe llamar antes a validarProducto.
 * @param {Object[]} productos
 * @param {Object} nuevo Datos del producto (sin id)
 * @returns {Object[]} Array nuevo con el producto añadido
 */
export const agregarProducto = (productos, nuevo) => {
  const id = productos.reduce((max, p) => Math.max(max, p.id), 0) + 1;
  return [...productos, { ...nuevo, id }];
};

/**
 * Corrige datos de un producto. El id nunca cambia.
 * Si el id no existe, devuelve la lista sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {Object} cambios Campos a modificar
 * @returns {Object[]} Array nuevo
 */
export const actualizarProducto = (productos, id, cambios) =>
  productos.map((p) => (mismoId(p.id, id) ? { ...p, ...cambios, id: p.id } : p));

/**
 * Retira un producto de la lista. Si el id no existe, devuelve la lista sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array nuevo sin ese producto
 */
export const eliminarProducto = (productos, id) =>
  productos.filter((p) => !mismoId(p.id, id));

/**
 * Suma unidades al stock. Si la cantidad no es un entero > 0 o el id no existe,
 * devuelve la lista sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} cantidad Unidades a sumar
 * @returns {Object[]} Array nuevo
 */
export const reponerStock = (productos, id, cantidad) => {
  if (!esCantidadValida(cantidad)) return [...productos];
  return productos.map((p) =>
    mismoId(p.id, id) ? { ...p, stock: p.stock + cantidad } : p
  );
};

/**
 * Resta unidades al stock. DECISIÓN: si se intentan vender más unidades de las que
 * hay (o la cantidad no es un entero > 0), NO se cambia nada y se devuelve la lista
 * sin cambios, así el stock nunca queda negativo.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} cantidad Unidades a restar
 * @returns {Object[]} Array nuevo
 */
export const venderStock = (productos, id, cantidad) => {
  if (!esCantidadValida(cantidad)) return [...productos];
  return productos.map((p) =>
    mismoId(p.id, id) && p.stock >= cantidad ? { ...p, stock: p.stock - cantidad } : p
  );
};

/**
 * Pone o quita un producto de las ofertas (invierte enOferta).
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array nuevo
 */
export const alternarOferta = (productos, id) =>
  productos.map((p) => (mismoId(p.id, id) ? { ...p, enOferta: !p.enOferta } : p));

/**
 * Aplica un descuento a todos los productos de una categoría.
 * DECISIÓN: el precio resultante se redondea a 2 decimales.
 * Si el porcentaje no está entre 1 y 100, devuelve la lista sin cambios.
 * @param {Object[]} productos
 * @param {string} categoria
 * @param {number} porcentaje Ej.: 10 para un 10 %
 * @returns {Object[]} Array nuevo
 */
export const aplicarDescuentoCategoria = (productos, categoria, porcentaje) => {
  if (typeof porcentaje !== 'number' || porcentaje < 1 || porcentaje > 100) {
    return [...productos];
  }
  return productos.map((p) =>
    p.categoria === categoria
      ? { ...p, precio: redondear(p.precio * (1 - porcentaje / 100)) }
      : p
  );
};

// ───────── BUSCAR Y FILTRAR ─────────

/**
 * Busca un producto por su id (acepta 3 y '3').
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object|null} El producto o null si no existe
 */
export const obtenerProductoPorId = (productos, id) =>
  productos.find((p) => mismoId(p.id, id)) ?? null;

/**
 * Busca productos cuyo nombre contenga el texto (sin distinguir mayúsculas ni tildes).
 * DECISIÓN: si el texto está vacío, devuelve todos los productos (copia de la lista).
 * @param {Object[]} productos
 * @param {string} [texto='']
 * @returns {Object[]} Array nuevo ([] si no hay coincidencias)
 */
export const buscarProductosPorNombre = (productos, texto = '') => {
  const buscado = normalizar(texto);
  if (buscado === '') return [...productos];
  return productos.filter((p) => normalizar(p.nombre).includes(buscado));
};

/**
 * Filtra por categoría. DECISIÓN: 'Todas' (valor por defecto) devuelve todos los productos.
 * @param {Object[]} productos
 * @param {string} [categoria='Todas']
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const filtrarPorCategoria = (productos, categoria = 'Todas') =>
  categoria === 'Todas'
    ? [...productos]
    : productos.filter((p) => p.categoria === categoria);

/**
 * Devuelve los productos que están en oferta.
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const productosEnOferta = (productos) => productos.filter((p) => p.enOferta);

/**
 * Devuelve los productos agotados (stock = 0).
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const productosAgotados = (productos) => productos.filter((p) => p.stock === 0);

// ───────── ORDENAR ─────────

/**
 * Ordena por un campo ('nombre', 'precio' o 'stock'). No modifica el original.
 * Si el campo no es válido, devuelve una copia sin ordenar.
 * @param {Object[]} productos
 * @param {string} [campo='nombre']
 * @param {string} [direccion='asc'] 'asc' o 'desc'
 * @returns {Object[]} Array nuevo ordenado
 */
export const ordenarProductos = (productos, campo = 'nombre', direccion = 'asc') => {
  if (!['nombre', 'precio', 'stock'].includes(campo)) return [...productos];
  const signo = direccion === 'desc' ? -1 : 1;
  return [...productos].sort((a, b) => {
    const resultado =
      typeof a[campo] === 'string'
        ? a[campo].localeCompare(b[campo], 'es')
        : a[campo] - b[campo];
    return resultado * signo;
  });
};

// ───────── RESUMIR ─────────

/**
 * Cuenta cuántos productos hay de cada categoría.
 * @param {Object[]} productos
 * @returns {Object} Ej.: { Periféricos: 3, Audio: 2 } ({} si la lista está vacía)
 */
export const contarPorCategoria = (productos) =>
  productos.reduce(
    (cuenta, p) => ({ ...cuenta, [p.categoria]: (cuenta[p.categoria] ?? 0) + 1 }),
    {}
  );

/**
 * Calcula el valor del almacén (suma de precio × stock), redondeado a 2 decimales.
 * @param {Object[]} productos
 * @returns {number} 0 si la lista está vacía
 */
export const calcularValorAlmacen = (productos) =>
  redondear(productos.reduce((total, p) => total + p.precio * p.stock, 0));

/**
 * Suma las unidades de stock de todos los productos.
 * @param {Object[]} productos
 * @returns {number} 0 si la lista está vacía
 */
export const calcularUnidadesTotales = (productos) =>
  productos.reduce((total, p) => total + p.stock, 0);

/**
 * Calcula el precio medio, redondeado a 2 decimales.
 * @param {Object[]} productos
 * @returns {number} 0 si la lista está vacía
 */
export const calcularPrecioMedio = (productos) =>
  productos.length === 0
    ? 0
    : redondear(productos.reduce((total, p) => total + p.precio, 0) / productos.length);

/**
 * Busca el producto más caro.
 * @param {Object[]} productos
 * @returns {Object|null} El producto o null si la lista está vacía
 */
export const obtenerProductoMasCaro = (productos) =>
  productos.reduce((caro, p) => (caro === null || p.precio > caro.precio ? p : caro), null);

/**
 * Resumen general de la tienda.
 * @param {Object[]} productos
 * @returns {Object} { totalProductos, unidadesTotales, valorAlmacen, precioMedio,
 *                     agotados, enOferta, productoMasCaro (nombre o null) }
 */
export const resumirTienda = (productos) => ({
  totalProductos: productos.length,
  unidadesTotales: calcularUnidadesTotales(productos),
  valorAlmacen: calcularValorAlmacen(productos),
  precioMedio: calcularPrecioMedio(productos),
  agotados: productosAgotados(productos).length,
  enOferta: productosEnOferta(productos).length,
  productoMasCaro: obtenerProductoMasCaro(productos)?.nombre ?? null,
});

// ───────── VALIDAR ─────────

/**
 * Valida los datos de un producto antes de darlo de alta.
 * @param {Object[]} productos Lista actual (para detectar nombres repetidos)
 * @param {Object} producto Datos a validar
 * @returns {string[]} Errores ([] si todo es correcto)
 */
export const validarProducto = (productos, producto) => {
  const reglas = [
    {
      error: 'El nombre es obligatorio.',
      falla: (p) => typeof p.nombre !== 'string' || p.nombre.trim() === '',
    },
    {
      error: 'Ya existe un producto con ese nombre.',
      falla: (p) =>
        typeof p.nombre === 'string' &&
        productos.some((x) => normalizar(x.nombre) === normalizar(p.nombre)),
    },
    {
      error: 'La categoría no es válida.',
      falla: (p) => !CATEGORIAS.includes(p.categoria),
    },
    {
      error: 'El precio debe ser un número mayor que 0.',
      falla: (p) => typeof p.precio !== 'number' || !Number.isFinite(p.precio) || p.precio <= 0,
    },
    {
      error: 'El stock debe ser un número entero igual o mayor que 0.',
      falla: (p) => !Number.isInteger(p.stock) || p.stock < 0,
    },
    {
      error: 'enOferta debe ser true o false.',
      falla: (p) => typeof p.enOferta !== 'boolean',
    },
  ];
  return reglas.filter((r) => r.falla(producto)).map((r) => r.error);
};