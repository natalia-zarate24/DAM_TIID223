
import { guardarDatos, obtenerDatos } from '../storage/localStorage';

const CLAVE = 'usuarios';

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
  return await obtenerDatos(CLAVE);
};

export const agregarUsuario = async (nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error) throw new Error(error);

  const usuarios = await obtenerUsuarios();
  usuarios.push({ id: Date.now().toString(), nombre: nombre.trim(), edad: Number(edad) });
  await guardarDatos(CLAVE, usuarios);
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const error = validarUsuario(nombre, edad);
  if (error) throw new Error(error);

  const usuarios = await obtenerUsuarios();
  const actualizados = usuarios.map((u) =>
    u.id === id ? { ...u, nombre: nombre.trim(), edad: Number(edad) } : u
  );
  await guardarDatos(CLAVE, actualizados);
};

export const eliminarUsuario = async (id) => {
  const usuarios = await obtenerUsuarios();
  await guardarDatos(CLAVE, usuarios.filter((u) => u.id !== id));
};
