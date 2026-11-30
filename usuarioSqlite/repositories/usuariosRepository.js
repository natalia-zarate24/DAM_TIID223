import { obtenerConexion } from '../database/database';

export const obtenerTodos = async () => {
  const db = await obtenerConexion();
  return await db.getAllAsync('SELECT * FROM usuarios ORDER BY id');
};

export const insertar = async (nombre, edad) => {
  const db = await obtenerConexion();
  await db.runAsync('INSERT INTO usuarios (nombre, edad) VALUES (?, ?)', [nombre, edad]);
};

export const actualizar = async (id, nombre, edad) => {
  const db = await obtenerConexion();
  await db.runAsync('UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?', [nombre, edad, Number(id)]);
};

export const eliminar = async (id) => {
  const db = await obtenerConexion();
  await db.runAsync('DELETE FROM usuarios WHERE id = ?', [Number(id)]);
};
