function Footer() {
  const fecha = new Date().toLocaleDateString("es-CL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });

  return (
    <footer className="footer">
      <span>TechStore Manager · Programación FrontEnd TI3031</span>
      <span>Estudiante: Maximiliano E. · Fecha: {fecha}</span>
    </footer>
  );
}

export default Footer;
