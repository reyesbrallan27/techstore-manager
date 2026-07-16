# Backend TechStore Manager

API REST con Node.js y Express.js para administrar productos.

## Instalación

```bash
npm install
```

## Ejecutar servidor

```bash
npm run dev
```

También se puede ejecutar con:

```bash
npm start
```

Servidor disponible en:

```text
http://localhost:3000
```

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | /productos | Obtener todos los productos |
| GET | /productos/:id | Obtener producto por ID |
| POST | /productos | Crear producto |
| PUT | /productos/:id | Actualizar producto |
| DELETE | /productos/:id | Eliminar producto |

## Ejemplo JSON para POST o PUT

```json
{
  "nombre": "Mouse Logitech G203",
  "categoria": "Periféricos",
  "precio": 29990,
  "stock": 20
}
```
