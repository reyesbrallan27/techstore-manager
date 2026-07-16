import cors from "cors";
import express from "express";
import logger from "./middlewares/logger.js";
import productosRoutes from "./routes/productos.routes.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "API TechStore Manager funcionando correctamente.",
    endpoints: {
      productos: "http://localhost:3000/productos"
    }
  });
});

app.use("/productos", productosRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: "Ruta no encontrada." });
});

app.use((error, req, res, next) => {
  console.error("Error interno:", error);
  res.status(500).json({ mensaje: "500 Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Servidor Express ejecutándose en http://localhost:${PORT}`);
});
