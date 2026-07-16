// Datos en memoria para la evaluación.
// No usa base de datos externa, por lo que al reiniciar el servidor vuelve a estos productos.
const productos = [
  {
    id: 1,
    nombre: "Notebook Lenovo IdeaPad 3",
    categoria: "Computadores",
    precio: 499990,
    stock: 8
  },
  {
    id: 2,
    nombre: "Monitor Samsung 24 pulgadas",
    categoria: "Monitores",
    precio: 129990,
    stock: 14
  },
  {
    id: 3,
    nombre: "Teclado Mecánico Redragon",
    categoria: "Periféricos",
    precio: 45990,
    stock: 25
  },
  {
    id: 4,
    nombre: "SSD Kingston 1TB NVMe",
    categoria: "Almacenamiento",
    precio: 74990,
    stock: 16
  },
  {
    id: 5,
    nombre: "Router TP-Link Archer",
    categoria: "Redes",
    precio: 59990,
    stock: 10
  }
];

export default productos;
