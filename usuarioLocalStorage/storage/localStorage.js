
export const guardarDatos = async (clave, datos) => {
  localStorage.setItem(clave, JSON.stringify(datos));
};

export const obtenerDatos = async (clave) => {
  const datos = localStorage.getItem(clave);
  return datos ? JSON.parse(datos) : [];
};

export const eliminarDatos = async (clave) => {
  localStorage.removeItem(clave);
};
