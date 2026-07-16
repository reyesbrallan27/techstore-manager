function Producto({ producto, onEditar, onEliminar }) {
  const formatoPrecio = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(producto.precio);

  return (
    <tr>
      <td data-label="ID">
        <span className="id-chip">#{producto.id}</span>
      </td>
      <td data-label="Nombre" className="product-name">{producto.nombre}</td>
      <td data-label="Categoría">
        <span className="category-chip">{producto.categoria}</span>
      </td>
      <td data-label="Precio">{formatoPrecio}</td>
      <td data-label="Stock">
        <span className={producto.stock <= 5 ? "stock low" : "stock"}>{producto.stock}</span>
      </td>
      <td data-label="Acciones" className="actions">
        <button className="btn btn-small btn-edit" onClick={() => onEditar(producto)}>
          Editar
        </button>
        <button className="btn btn-small btn-delete" onClick={() => onEliminar(producto.id)}>
          Eliminar
        </button>
      </td>
    </tr>
  );
}

export default Producto;
