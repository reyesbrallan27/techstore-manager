function Navbar({ onMenuClick, cargando }) {
  return (
    <header className="topbar">
      <button className="menu-toggle" type="button" onClick={onMenuClick} aria-label="Abrir menú">
        ☰
      </button>

      <div>
        <p className="eyebrow">Panel administrativo</p>
        <h1>TechStore Manager</h1>
      </div>

      <div className="topbar-actions">
        <span className={cargando ? "status-dot loading" : "status-dot"}></span>
        <span className="status-pill">React + Express</span>
      </div>
    </header>
  );
}

export default Navbar;
