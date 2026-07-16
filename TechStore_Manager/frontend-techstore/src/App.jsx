import { useEffect, useMemo, useState } from "react";
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  obtenerProductoPorId,
  obtenerProductos
} from "./api/productosApi";
import Footer from "./components/Footer";
import FormularioProducto from "./components/FormularioProducto";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import TablaProductos from "./components/TablaProductos";

function App() {
  const [productos, setProductos] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
  const [busquedaId, setBusquedaId] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cargarProductos = async () => {
    try {
      setCargando(true);
      const datos = await obtenerProductos();
      setProductos(datos);
      setError("");
    } catch (err) {
      setError("No se pudo conectar con la API. Verifica que el backend esté ejecutándose en http://localhost:3000");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const resumen = useMemo(() => {
    const stockTotal = productos.reduce((total, producto) => total + producto.stock, 0);
    const valorInventario = productos.reduce((total, producto) => total + producto.precio * producto.stock, 0);
    const stockCritico = productos.filter((producto) => producto.stock <= 5).length;

    return {
      totalProductos: productos.length,
      stockTotal,
      valorInventario,
      stockCritico
    };
  }, [productos]);

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setError("");
    window.setTimeout(() => setMensaje(""), 3000);
  };

  const obtenerMensajeError = (err) => {
    const data = err?.response?.data;
    if (data?.errores?.length) return data.errores.join(" ");
    if (data?.mensaje) return data.mensaje;
    return "Ocurrió un error inesperado.";
  };

  const manejarGuardar = async (producto) => {
    try {
      setCargando(true);
      await crearProducto(producto);
      await cargarProductos();
      mostrarMensaje("Producto creado correctamente.");
    } catch (err) {
      setError(obtenerMensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  const manejarActualizar = async (id, producto) => {
    try {
      setCargando(true);
      await actualizarProducto(id, producto);
      setProductoEditando(null);
      await cargarProductos();
      mostrarMensaje("Producto actualizado correctamente.");
    } catch (err) {
      setError(obtenerMensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm("¿Seguro que deseas eliminar este producto?");
    if (!confirmar) return;

    try {
      setCargando(true);
      await eliminarProducto(id);
      if (productoEditando?.id === id) setProductoEditando(null);
      await cargarProductos();
      mostrarMensaje("Producto eliminado correctamente.");
    } catch (err) {
      setError(obtenerMensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  const buscarPorId = async (evento) => {
    evento.preventDefault();

    if (!busquedaId.trim()) {
      cargarProductos();
      return;
    }

    try {
      setCargando(true);
      const producto = await obtenerProductoPorId(busquedaId);
      setProductos([producto]);
      mostrarMensaje(`Producto encontrado: ${producto.nombre}`);
    } catch (err) {
      setProductos([]);
      setError(obtenerMensajeError(err));
    } finally {
      setCargando(false);
    }
  };

  const limpiarBusqueda = () => {
    setBusquedaId("");
    cargarProductos();
  };

  const valorFormateado = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(resumen.valorInventario);

  const actividad = productos.slice(0, 4);

  return (
    <div className="admin-shell">
      <Sidebar abierto={menuAbierto} onCerrar={() => setMenuAbierto(false)} />
      {menuAbierto && <button className="overlay show" type="button" onClick={() => setMenuAbierto(false)} aria-label="Cerrar menú" />}

      <div className="admin-main">
        <Navbar onMenuClick={() => setMenuAbierto(true)} cargando={cargando} />

        <main className="dashboard-content" id="dashboard">
          <section className="hero-panel">
            <div className="hero-copy">
              <p className="eyebrow">Control central de inventario</p>
              <h2>Panel tecnológico para administrar productos</h2>
              <p>
                Interfaz tipo AdminLTE: menú lateral, tarjetas de resumen, buscador, formulario y tabla conectada a la API REST.
              </p>
            </div>
            <div className="terminal-card">
              <span className="terminal-dot"></span>
              <code>GET /productos</code>
              <code>POST /productos</code>
              <code>PUT /productos/:id</code>
              <code>DELETE /productos/:id</code>
            </div>
          </section>

          <section className="stats-grid">
            <StatCard titulo="Productos" valor={resumen.totalProductos} detalle="registros activos" icono="▣" />
            <StatCard titulo="Stock total" valor={resumen.stockTotal} detalle="unidades disponibles" icono="◫" />
            <StatCard titulo="Valor inventario" valor={valorFormateado} detalle="estimado CLP" icono="$" />
            <StatCard titulo="Stock crítico" valor={resumen.stockCritico} detalle="productos ≤ 5" icono="!" />
          </section>

          {mensaje && <div className="alert alert-success">{mensaje}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          <section className="admin-grid">
            <div className="left-column">
              <FormularioProducto
                productoEditando={productoEditando}
                onGuardar={manejarGuardar}
                onActualizar={manejarActualizar}
                onCancelar={() => setProductoEditando(null)}
                cargando={cargando}
              />

              <section className="panel activity-panel" id="actividad">
                <div className="panel-header">
                  <div>
                    <p className="eyebrow">Actividad</p>
                    <h2>Últimos registros</h2>
                  </div>
                </div>
                <div className="timeline">
                  {actividad.length === 0 ? (
                    <p className="empty-text">Sin actividad registrada.</p>
                  ) : (
                    actividad.map((producto) => (
                      <article key={producto.id}>
                        <span></span>
                        <div>
                          <strong>{producto.nombre}</strong>
                          <p>{producto.categoria} · stock {producto.stock}</p>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            </div>

            <div className="right-column">
              <section className="panel toolbar-panel" id="buscar-id">
                <div className="panel-header compact">
                  <div>
                    <p className="eyebrow">Consulta rápida</p>
                    <h2>Buscar producto por ID</h2>
                  </div>
                </div>
                <form onSubmit={buscarPorId} className="search-form">
                  <input
                    id="busquedaId"
                    type="number"
                    min="1"
                    placeholder="Ej: 1"
                    value={busquedaId}
                    onChange={(evento) => setBusquedaId(evento.target.value)}
                  />
                  <button className="btn btn-primary" type="submit">Buscar</button>
                  <button className="btn btn-ghost" type="button" onClick={limpiarBusqueda}>Mostrar todos</button>
                </form>
              </section>

              <TablaProductos
                productos={productos}
                onEditar={setProductoEditando}
                onEliminar={manejarEliminar}
                cargando={cargando}
              />
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
