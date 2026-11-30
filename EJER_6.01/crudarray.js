const tareas = [
  { id: 1, descripcion: "Comprar suministros de oficina", completada: false },
  { id: 2, descripcion: "Revisar código del proyecto Beta", completada: true },
  { id: 3, descripcion: "Planificar reunión semanal", completada: false },
  { id: 4, descripcion: "Responder correos urgentes", completada: false }
];

// 1.1 CREATE: spread + literal de array
const tareasConNueva = [
  ...tareas,
  { id: 5, descripcion: "Investigar nueva librería JS", completada: false }
];

// 2.1 READ: pendientes
const pendientes = tareas.filter(t => !t.completada);

// 2.2 READ: tarea con id 3
const tareaEspecifica = tareas.find(t => t.id === 3);

// 3.1 UPDATE: marcar la tarea 4 como completada
const tareasActualizadas = tareas.map(t =>
  t.id === 4 ? { ...t, completada: true } : t
);

// 4.1 DELETE: todas excepto la id 2
const tareasRestantes = tareas.filter(t => t.id !== 2);

// 5.1 Flujo completo encadenado
const pendientesUrgentes = tareas
  .map(t => (!t.completada ? { ...t, urgente: true } : t))
  .filter(t => !t.completada);

// Ampliación: solo las descripciones
const descripcionesUrgentes = tareas
  .map(t => (!t.completada ? { ...t, urgente: true } : t))
  .filter(t => !t.completada)
  .map(t => t.descripcion);
// -> ["Comprar suministros de oficina", "Planificar reunión semanal", "Responder correos urgentes"]