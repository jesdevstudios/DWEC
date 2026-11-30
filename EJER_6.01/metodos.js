const libros = [
  { titulo: "Cien años de soledad", autor: "García Márquez", paginas: 410, categoria: "Ficción", precio: 25.00 },
  { titulo: "El poder del ahora", autor: "Eckhart Tolle", paginas: 235, categoria: "Autoayuda", precio: 15.50 },
  { titulo: "El código Da Vinci", autor: "Dan Brown", paginas: 689, categoria: "Misterio", precio: 12.75 },
  { titulo: "1984", autor: "George Orwell", paginas: 328, categoria: "Ficción", precio: 18.00 },
  { titulo: "Sapiens", autor: "Yuval Noah Harari", paginas: 498, categoria: "Historia", precio: 30.00 }
];

// 1.1 forEach: solo imprime, no devuelve nada
libros.forEach(libro => console.log(`El libro ${libro.titulo} tiene ${libro.paginas} páginas.`));

// 1.2 map: nuevo array de 5 objetos con solo titulo y autor
const titulosYAutores = libros.map(({ titulo, autor }) => ({ titulo, autor }));

// 2.1 filter: solo los de Ficción (2 elementos)
const librosDeFiccion = libros.filter(libro => libro.categoria === "Ficción");

// 2.2 find: primer libro con precio <= 15.00 (un único objeto)
const libroBarato = libros.find(libro => libro.precio <= 15.00);
// -> "El código Da Vinci" (12.75). Ojo: "El poder del ahora" cuesta 15.50, no cumple.

// 3.1 reduce: suma de páginas con valor inicial 0
const totalPaginas = libros.reduce((acc, libro) => acc + libro.paginas, 0);
// -> 2160

// 3.2 every y some
const todosSonLargos = libros.every(libro => libro.paginas > 200);  // true
const algunoEsCaro = libros.some(libro => libro.precio > 28.00);    // true (Sapiens, 30.00)

// 4.1 Encadenamiento en una sola línea
const resultadoCadena = libros.filter(l => l.paginas > 400).map(l => l.titulo).join(" | ");
// -> "Cien años de soledad | El código Da Vinci | Sapiens"