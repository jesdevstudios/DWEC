const temperaturas = [12, 5, 32, 100, 28, 0, -5];

// 1. Sin argumentos: ordena como TEXTO (por código Unicode)
console.log([...temperaturas].sort());
// -> [-5, 0, 100, 12, 28, 32, 5]   ¡incorrecto!
// "100" va antes que "12" y "5" va al final, porque se comparan como strings.

// 2. Con función de comparación (menor a mayor)
const ordenadas = [...temperaturas].sort((a, b) => a - b);
// -> [-5, 0, 5, 12, 28, 32, 100]

const jugadores = [
  { nombre: "Erik", puntos: 450 },
  { nombre: "Valeria", puntos: 980 },
  { nombre: "Matias", puntos: 120 },
  { nombre: "Sandra", puntos: 750 }
];

const ranking = [...jugadores].sort((a, b) => b.puntos - a.puntos);
console.log(ranking);
// -> Valeria (980), Sandra (750), Erik (450), Matias (120)

console.log(jugadores); // sin cambios: Erik, Valeria, Matias, Sandragit