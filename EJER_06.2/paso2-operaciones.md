# Paso 2 · Detectar las operaciones

## Frases "El usuario quiere…" (verbo en negrita)

### Cambiar
1. El usuario quiere **añadir** un producto nuevo.
2. El usuario quiere **corregir** los datos de un producto.
3. El usuario quiere **retirar** un producto que ya no vende.
4. El usuario quiere **sumar** unidades al stock de un producto (llega mercancía).
5. El usuario quiere **restar** unidades al stock de un producto (venta), sin dejarlo negativo.
6. El usuario quiere **poner o quitar** un producto de las ofertas.
7. El usuario quiere **aplicar** un descuento a todos los productos de una categoría.

### Buscar y filtrar
8. El usuario quiere **ver** la ficha de un producto concreto.
9. El usuario quiere **buscar** productos por su nombre.
10. El usuario quiere **ver** solo los productos de una categoría.
11. El usuario quiere **ver** solo los productos en oferta.
12. El usuario quiere **ver** solo los productos agotados.

### Ordenar
13. El usuario quiere **ordenar** la lista por nombre.
14. El usuario quiere **ordenar** la lista por precio.
15. El usuario quiere **ordenar** la lista por unidades.

### Resumir
16. El usuario quiere **contar** cuántos productos hay de cada categoría.
17. El usuario quiere **calcular** el dinero que hay en el almacén.
18. El usuario quiere **saber** cuál es el producto más caro.
19. El usuario quiere **obtener** un resumen general de la tienda.

### Validar
20. El usuario quiere **comprobar** que un producto nuevo tiene datos correctos antes de darlo de alta.

## Repaso: ¿falta algo?

- **Cambiar:** falta algo que dé el id al producto nuevo.
  Lo hará `agregarProducto` (id máximo + 1).
- **Buscar y filtrar:** falta un valor para "ver todas las categorías".
  Se resolverá con `'Todas'`.
- **Ordenar:** falta el sentido (ascendente/descendente).
  Se añade como parámetro opcional.
- **Resumir:** el resumen general necesita:
  21. **calcular** las unidades totales en stock.
  22. **calcular** el precio medio.
- **Validar:** también conviene validar al corregir datos.
  La app puede llamar a `validarProducto` antes de `actualizarProducto`.

## Agrupación final en las 5 familias

| Familia | Frases |
| --- | --- |
| Cambiar | 1–7 |
| Buscar y filtrar | 8–12 |
| Ordenar | 13–15 (una sola función con parámetro) |
| Resumir | 16–19, 21, 22 |
| Validar | 20 |