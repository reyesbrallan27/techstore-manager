import Producto from "./Producto";

function TablaProductos({ productos, onEditar, onEliminar, cargando }) {
  return (
    <section className="panel table-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Inventario</p>
          <h2>Productos disponibles</h2>
        </div>
        <span className="panel-badge">{productos.length} registros</span>
      </div>

      {cargando ? (
        <div className="empty-state">Cargando productos desde la API...</div>
      ) : productos.length === 0 ? (
        <div className="empty-state">No hay productos para mostrar.</div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Editar / Eliminar</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <Producto
                  key={producto.id}
                  producto={producto}
                  onEditar={onEditar}
                  onEliminar={onEliminar}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default TablaProductos;
