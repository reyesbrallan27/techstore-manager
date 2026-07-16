function Sidebar({ abierto, onCerrar }) {
  const opciones = [
    { icono: "⌂", texto: "Dashboard", activo: true },
    { icono: "▣", texto: "Productos" },
    { icono: "⌕", texto: "Buscar ID" },
    { icono: "◷", texto: "Actividad" },
    { icono: "⚙", texto: "Ajustes" }
  ];

  return (
    <aside className={abierto ? "sidebar open" : "sidebar"}>
      <div className="sidebar-brand">
        <div className="brand-mark">TS</div>
        <div>
          <strong>TechStore</strong>
          <span>Manager</span>
        </div>
      </div>

      <nav className="sidebar-menu" aria-label="Menú principal">
        {opciones.map((opcion) => (
          <a
            key={opcion.texto}
            href={`#${opcion.texto.toLowerCase().replace(" ", "-")}`}
            className={opcion.activo ? "menu-item active" : "menu-item"}
            onClick={onCerrar}
          >
            <span>{opcion.icono}</span>
            {opcion.texto}
          </a>
        ))}
      </nav>

      <div className="sidebar-card">
        <small>API REST</small>
        <strong>localhost:3000</strong>
        <p>CRUD conectado con React + Axios</p>
      </div>
    </aside>
  );
}

export default Sidebar;
