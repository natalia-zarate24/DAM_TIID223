import { obtenerTodos, insertar, actualizar, eliminar } from '../repositories/usuariosRepository';

const validarUsuario = (nombre, edad) => {
  if (!nombre || nombre.trim() === '') {
    return 'El nombre es obligatorio';
  }
  if (!edad || isNaN(edad) || Number(edad) <= 0) {
    return 'La edad debe ser un número mayor a 0';
  }
  return null;
};

export const obtenerUsuarios = async () => {
  return await obtenerTodos();
};

export const agregarUsuario = async (nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error) throw new Error(error);

  await insertar(nombre.trim(), Number(edad));
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error) throw new Error(error);

  await actualizar(id, nombre.trim(), Number(edad));
};

export const eliminarUsuario = async (id) => {
  await eliminar(id);
};
