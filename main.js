// main.js — CONECTA la página con el servicio y la vista.
// Cada evento sigue tres pasos: 1) leer la página, 2) llamar al servicio, 3) pintar con la vista.

import { CATEGORIAS, productos } from './productos.js';
import {
  agregarProducto,
  eliminarProducto,
  alternarOferta as cambiarOferta,
  buscarProductosPorNombre as buscarProductos,
  filtrarPorCategoria,
  ordenarProductos,
  calcularValorAlmacen as valorAlmacen,
  validarProducto
} from './servicio-productos.js';
import * as vista from './vista.js';

// --- Elementos de la página ---
const formulario = document.querySelector('#formulario');
const campoNombre = document.querySelector('#nombre');
const campoCategoria = document.querySelector('#categoria');
const campoPrecio = document.querySelector('#precio');
const campoStock = document.querySelector('#stock');
const campoOferta = document.querySelector('#oferta');
const listaErrores = document.querySelector('#errores');
const buscador = document.querySelector('#buscador');
const filtroCategoria = document.querySelector('#filtro-categoria');
const orden = document.querySelector('#orden');
const resumen = document.querySelector('#resumen');
const cuerpoTabla = document.querySelector('#tabla-productos');

// --- Estado de la aplicación: el array vive aquí, no en el servicio ---
let inventario = productos;

// Aplica búsqueda, filtro y orden, y vuelve a pintar la tabla
function actualizarVista() {
  let lista = buscarProductos(inventario, buscador.value);

  // Ejercicio 2: filtra la lista por la categoría elegida en filtroCategoria
  // (Adaptamos 'todas' a 'Todas' tal como espera tu servicio-productos.js)
  const categoriaElegida = filtroCategoria.value === 'todas' ? 'Todas' : filtroCategoria.value;
  lista = filtrarPorCategoria(lista, categoriaElegida);

  // Ejercicio 3: ordena la lista por el campo elegido en orden
  lista = ordenarProductos(lista, orden.value);

  vista.pintarTabla(lista, cuerpoTabla);
  vista.pintarResumen(lista.length, inventario.length, valorAlmacen(inventario), resumen);
}

// --- Arranque: rellenar las categorías y pintar la tabla ---
vista.rellenarSelect(campoCategoria, CATEGORIAS);
vista.rellenarSelect(filtroCategoria, CATEGORIAS);
actualizarVista();

// --- Ejercicio 1 (resuelto, sirve de modelo): buscar por nombre ---
buscador.addEventListener('input', actualizarVista);

// --- Ejercicio 2: filtrar por categoría ---
filtroCategoria.addEventListener('change', actualizarVista);

// --- Ejercicio 3: ordenar ---
orden.addEventListener('change', actualizarVista);

// --- Ejercicio 4: borrar y cambiar oferta (delegación en la tabla) ---
cuerpoTabla.addEventListener('click', (evento) => {
  const accion = evento.target.getAttribute('data-accion');
  if (accion === null) return;

  const id = evento.target.getAttribute('data-id');

  if (accion === 'borrar') {
    inventario = eliminarProducto(inventario, id);
  } else if (accion === 'oferta') {
    inventario = cambiarOferta(inventario, id);
  }

  actualizarVista();
});

// --- Ejercicio 5: agregar un producto ---
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const datos = {
    nombre: campoNombre.value.trim(),
    categoria: campoCategoria.value,
    precio: Number(campoPrecio.value),
    stock: Number(campoStock.value),
    enOferta: campoOferta.checked
  };

  // Tu función validarProducto recibe (inventario, datos)
  const errores = validarProducto(inventario, datos);
  vista.pintarErrores(errores, listaErrores);

  if (errores.length === 0) {
    inventario = agregarProducto(inventario, datos);
    formulario.reset();
    actualizarVista();
  }
});