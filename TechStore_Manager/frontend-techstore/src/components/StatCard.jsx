function StatCard({ titulo, valor, detalle, icono }) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{icono}</div>
      <div>
        <p>{titulo}</p>
        <strong>{valor}</strong>
        <span>{detalle}</span>
      </div>
    </article>
  );
}

export default StatCard;
