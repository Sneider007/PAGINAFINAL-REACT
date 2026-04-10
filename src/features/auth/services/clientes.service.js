import api from '../api/axios';

/** 📄 Listar clientes */
export const getclientess = async () => {
  return api.get('/clientes');
};

/** 📝 Crear clientes */
export const crearclientes = async (data) => {
  return api.post('/clientes', data);
};

/** 🔍 Obtener cliente por ID */
export const getclientes = (id) =>
  api.get(`/clientes/${id}`);

/** ✏️ Actualizar cliente */
export const actualizarclientes = (id, data) =>
  api.put(`/clientes/${id}`, data);

/** 🗑️ Eliminar cliente */
export const eliminarclientes = (id) =>
  api.delete(`/clientes/${id}`);

/** 🔐 Login */
export const loginRequest = async (data) => {
  return api.post('/auth/login', data);
};

/** 🆕 Registro */
// clientes.service.js — agregar esta línea
export const registerRequest = (data) =>
 api.post('/auth/register', data);