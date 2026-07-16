import productos from "../data/productos.js";

const normalizarProducto = ({ nombre, categoria, precio, stock }) => ({
  nombre: String(nombre ?? "").trim(),
  categoria: String(categoria ?? "").trim(),
  precio: Number(precio),
  stock: Number(stock)
});

const validarProducto = (producto) => {
  const errores = [];

  if (!producto.nombre) errores.push("El nombre no puede estar vacío.");
  if (!producto.categoria) errores.push("La categoría no puede estar vacía.");
  if (!Number.isFinite(producto.precio) || producto.precio <= 0) {
    errores.push("El precio debe ser mayor a cero.");
  }
  if (!Number.isInteger(producto.stock) || producto.stock < 0) {
    errores.push("El stock debe ser un número entero mayor o igual a cero.");
  }

  return errores;
};

const obtenerSiguienteId = () => {
  if (productos.length === 0) return 1;
  return Math.max(...productos.map((producto) => producto.id)) + 1;
};

export const obtenerProductos = (req, res, next) => {
  try {
    return res.status(200).json(productos);
  } catch (error) {
    return next(error);
  }
};

export const obtenerProductoPorId = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ mensaje: "El ID debe ser un número válido." });
    }

    const producto = productos.find((item) => item.id === id);

    if (!producto) {
      return res.status(404).json({ mensaje: "Producto no encontrado." });
    }

    return res.status(200).json(producto);
  } catch (error) {
    return next(error);
  }
};

export const crearProducto = (req, res, next) => {
  try {
    const productoNormalizado = normalizarProducto(req.body);
    const errores = validarProducto(productoNormalizado);

    if (errores.length > 0) {
      return res.status(400).json({ mensaje: "Datos inválidos.", errores });
    }

    const nuevoProducto = {
      id: obtenerSiguienteId(),
      ...productoNormalizado
    };

    productos.push(nuevoProducto);

    return res.status(201).json({
      mensaje: "Producto creado correctamente.",
      producto: nuevoProducto
    });
  } catch (error) {
    return next(error);
  }
};

export const actualizarProducto = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ mensaje: "El ID debe ser un número válido." });
    }

    const indice = productos.findIndex((item) => item.id === id);

    if (indice === -1) {
      return res.status(404).json({ mensaje: "Producto no encontrado." });
    }

    const productoNormalizado = normalizarProducto(req.body);
    const errores = validarProducto(productoNormalizado);

    if (errores.length > 0) {
      return res.status(400).json({ mensaje: "Datos inválidos.", errores });
    }

    productos[indice] = {
      id,
      ...productoNormalizado
    };

    return res.status(200).json({
      mensaje: "Producto actualizado correctamente.",
      producto: productos[indice]
    });
  } catch (error) {
    return next(error);
  }
};

export const eliminarProducto = (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ mensaje: "El ID debe ser un número válido." });
    }

    const indice = productos.findIndex((item) => item.id === id);

    if (indice === -1) {
      return res.status(404).json({ mensaje: "Producto no encontrado." });
    }

    const productoEliminado = productos.splice(indice, 1)[0];

    return res.status(200).json({
      mensaje: "Producto eliminado correctamente.",
      producto: productoEliminado
    });
  } catch (error) {
    return next(error);
  }
};
