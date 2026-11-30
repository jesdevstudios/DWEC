# Paso 1 · Conocer los datos

| Campo | Tipo | Ejemplo | Reglas |
| --- | --- | --- | --- |
| id | entero | 2 | > 0, único, no se repite entre productos |
| nombre | string | Monitor 27" | obligatorio, no puede estar vacío ni ser solo espacios, no repetido |
| categoria | string | Periféricos | obligatoria, solo uno de los valores de CATEGORIAS (Accesorios, Audio, Monitores, Periféricos) |
| precio | número (decimal) | 59.9 | obligatorio, > 0, máximo 2 decimales, no puede ser texto |
| stock | entero | 12 | obligatorio, >= 0 (0 = agotado), sin decimales, nunca negativo |
| enOferta | booleano | true | solo true o false |

## Preguntas

1. **¿Por qué campos tendría sentido ordenar?**
   Por `nombre` (alfabético), `precio` (de menor a mayor o al revés) y `stock` (unidades).
   El `id` no aporta nada al usuario.

2. **¿Por qué campos tendría sentido filtrar?**
   Por `categoria` (valores fijos), `enOferta` (true/false) y `stock` (agotados = 0).
   También se puede buscar por texto en `nombre`.

3. **¿Con qué campos se pueden hacer cálculos?**
   Con `precio` y `stock` (numéricos), solos o combinados.
   Por ejemplo, precio × stock da el valor del almacén.