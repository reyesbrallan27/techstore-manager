import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/productos",
  headers: {
    "Content-Type": "application/json"
  }
});

export const obtenerProductos = async () => {
  const respuesta = await api.get("/");
  return respuesta.data;
};

export const obtenerProductoPorId = async (id) => {
  const respuesta = await api.get(`/${id}`);
  return respuesta.data;
};

export const crearProducto = async (producto) => {
  const respuesta = await api.post("/", producto);
  return respuesta.data;
};

export const actualizarProducto = async (id, producto) => {
  const respuesta = await api.put(`/${id}`, producto);
  return respuesta.data;
};

export const eliminarProducto = async (id) => {
  const respuesta = await api.delete(`/${id}`);
  return respuesta.data;
};
