const logger = (req, res, next) => {
  const fecha = new Intl.DateTimeFormat("es-CL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  })
    .format(new Date())
    .replaceAll("/", "-")
    .replace(",", "");

  console.log(`${req.method} ${req.originalUrl} ${fecha}`);
  next();
};

export default logger;
