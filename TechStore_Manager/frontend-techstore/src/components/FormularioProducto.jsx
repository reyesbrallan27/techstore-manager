import { useEffect, useState } from "react";

const formularioInicial = {
  nombre: "",
  categoria: "",
  precio: "",
  stock: ""
};

function FormularioProducto({ productoEditando, onGuardar, onActualizar, onCancelar, cargando }) {
  const [formulario, setFormulario] = useState(formularioInicial);
  const [errores, setErrores] = useState([]);

  useEffect(() => {
    if (productoEditando) {
      setFormulario({
        nombre: productoEditando.nombre,
        categoria: productoEditando.categoria,
        precio: String(productoEditando.precio),
        stock: String(productoEditando.stock)
      });
      setErrores([]);
    } else {
      setFormulario(formularioInicial);
    }
  }, [productoEditando]);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setFormulario((prevFormulario) => ({
      ...prevFormulario,
      [name]: value
    }));
  };

  const validarFormulario = () => {
    const erroresDetectados = [];
    const precio = Number(formulario.precio);
    const stock = Number(formulario.stock);

    if (!formulario.nombre.trim()) erroresDetectados.push("El nombre no puede estar vacío.");
    if (!formulario.categoria.trim()) erroresDetectados.push("La categoría no puede estar vacía.");
    if (!Number.isFinite(precio) || precio <= 0) erroresDetectados.push("El precio debe ser mayor a cero.");
    if (!Number.isInteger(stock) || stock < 0) erroresDetectados.push("El stock debe ser un entero mayor o igual a cero.");

    setErrores(erroresDetectados);
    return erroresDetectados.length === 0;
  };

  const manejarSubmit = (evento) => {
    evento.preventDefault();

    if (!validarFormulario()) return;

    const producto = {
      nombre: formulario.nombre.trim(),
      categoria: formulario.categoria.trim(),
      precio: Number(formulario.precio),
      stock: Number(formulario.stock)
    };

    if (productoEditando) {
      onActualizar(productoEditando.id, producto);
    } else {
      onGuardar(producto);
      setFormulario(formularioInicial);
    }
  };

  const cancelarEdicion = () => {
    setFormulario(formularioInicial);
    setErrores([]);
    onCancelar();
  };

  return (
    <section className="panel form-panel" id="productos">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Operación CRUD</p>
          <h2>{productoEditando ? "Editar producto" : "Nuevo producto"}</h2>
        </div>
        <span className="panel-badge">{productoEditando ? `ID ${productoEditando.id}` : "POST"}</span>
      </div>

      {errores.length > 0 && (
        <div className="alert alert-error">
          {errores.map((error) => (
            <p key={error}>{error}</p>
          ))}
        </div>
      )}

      <form onSubmit={manejarSubmit} className="product-form">
        <label>
          Nombre
          <input
            type="text"
            name="nombre"
            placeholder="Ej: Notebook Gamer ASUS"
            value={formulario.nombre}
            onChange={manejarCambio}
          />
        </label>

        <label>
          Categoría
          <input
            type="text"
            name="categoria"
            placeholder="Ej: Computadores"
            value={formulario.categoria}
            onChange={manejarCambio}
          />
        </label>

        <div className="field-grid">
          <label>
            Precio
            <input
              type="number"
              name="precio"
              min="1"
              placeholder="399990"
              value={formulario.precio}
              onChange={manejarCambio}
            />
          </label>

          <label>
            Stock
            <input
              type="number"
              name="stock"
              min="0"
              step="1"
              placeholder="12"
              value={formulario.stock}
              onChange={manejarCambio}
            />
          </label>
        </div>

        <div className="button-group">
          {!productoEditando && (
            <button type="submit" className="btn btn-primary" disabled={cargando}>
              Guardar
            </button>
          )}

          {productoEditando && (
            <>
              <button type="submit" className="btn btn-primary" disabled={cargando}>
                Actualizar
              </button>
              <button type="button" className="btn btn-ghost" onClick={cancelarEdicion}>
                Cancelar
              </button>
            </>
          )}
        </div>
      </form>
    </section>
  );
}

export default FormularioProducto;
