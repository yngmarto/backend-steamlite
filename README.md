# Steamlite Backend API

API REST para la gestión de productos y usuarios de Steamlite.

---

## 🚀 Configuración

### Requisitos previos
- Node.js instalado
- MongoDB corriendo (local o remoto)

### Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
   - Crear archivo `.env` en la raíz del proyecto:
   ```
   DB=mongodb://localhost:27017/steamlite
   PORT=3000
   ```

3. **Iniciar servidor:**
```bash
npm start
```

El servidor estará disponible en: `http://localhost:3000`

---

## 📚 Endpoints

### Base URL
```
http://localhost:3000/api
```

---

## 🛍️ Productos

### 1. Obtener todos los productos

**URL:**
```
GET http://localhost:3000/api/producto/traerProductos
```

**Body (raw):**
```
(No requiere body)
```

**Ejemplo de respuesta:**
```json
{
  "status": "success",
  "message": "Productos",
  "productos": [
    {
      "_id": "6914d0e0eccd309ca34a961a",
      "nombre": "Cyberpunk 2077",
      "descripcion": "Videojuego de rol de acción en mundo abierto ambientado en el futuro distópico de Night City.",
      "precio": 29990,
      "imagen": "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg",
      "__v": 0
    }
  ]
}
```

---

### 2. Obtener un producto específico

**URL:**
```
GET http://localhost:3000/api/producto/traerUnProductoEspecifico/6914d0e0eccd309ca34a961a
```

**Body (raw):**
```
(No requiere body)
```

**Ejemplo de respuesta:**
```json
{
  "status": "success",
  "message": "Producto",
  "producto": {
    "_id": "6914d0e0eccd309ca34a961a",
    "nombre": "Cyberpunk 2077",
    "descripcion": "Videojuego de rol de acción en mundo abierto ambientado en el futuro distópico de Night City.",
    "precio": 29990,
    "imagen": "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg",
    "__v": 0
  }
}
```

---

### 3. Crear un producto

**URL:**
```
POST http://localhost:3000/api/producto/agregarProducto
```

**Body (raw):**
```json
{
  "nombre": "The Witcher 3: Wild Hunt",
  "descripcion": "Aventura épica de fantasía con Geralt de Rivia en un mundo vasto y detallado.",
  "precio": 24990,
  "imagen": "https://upload.wikimedia.org/wikipedia/en/0/0c/Witcher_3_cover_art.jpg"
}
```

**Ejemplo de respuesta:**
```json
{
  "status": "success",
  "message": "Producto guardado con exito",
  "productoGuardado": {
    "_id": "6914d0e0eccd309ca34a961b",
    "nombre": "The Witcher 3: Wild Hunt",
    "descripcion": "Aventura épica de fantasía con Geralt de Rivia en un mundo vasto y detallado.",
    "precio": 24990,
    "imagen": "https://upload.wikimedia.org/wikipedia/en/0/0c/Witcher_3_cover_art.jpg",
    "__v": 0
  }
}
```

---

### 4. Editar un producto

**URL:**
```
PUT http://localhost:3000/api/producto/editarProducto/6914d0e0eccd309ca34a961a
```

**Body (raw):**
```json
{
  "nombre": "Cyberpunk 2077 - Edición Actualizada",
  "descripcion": "Versión mejorada del videojuego con todas las actualizaciones",
  "precio": 34990,
  "imagen": "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg"
}
```

**Ejemplo de respuesta:**
```json
{
  "status": "success",
  "message": "Producto editado con exito",
  "productoEditado": {
    "_id": "6914d0e0eccd309ca34a961a",
    "nombre": "Cyberpunk 2077 - Edición Actualizada",
    "descripcion": "Versión mejorada del videojuego con todas las actualizaciones",
    "precio": 34990,
    "imagen": "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg",
    "__v": 0
  }
}
```

---

### 5. Eliminar un producto

**URL:**
```
DELETE http://localhost:3000/api/producto/eliminarProducto/6914d0e0eccd309ca34a961a
```

**Body (raw):**
```
(No requiere body)
```

**Ejemplo de respuesta:**
```json
{
  "status": "success",
  "message": "Producto eliminado con exito",
  "productoEliminar": {
    "_id": "6914d0e0eccd309ca34a961a",
    "nombre": "Cyberpunk 2077",
    "descripcion": "Videojuego de rol de acción...",
    "precio": 29990,
    "imagen": "https://...",
    "__v": 0
  }
}
```

---

## 👤 Usuarios

### 1. Registrar usuario

**URL:**
```
POST http://localhost:3000/api/usuario/register
```

**Body (raw):**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "contraseña": "miPassword123"
}
```

**Ejemplo de respuesta:**
```json
{
  "status": "success",
  "message": "Usuario registrado con exito",
  "UsuarioGuardado": {
    "_id": "6914d0e0eccd309ca34a961c",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "contraseña": "$2b$10$abcdefghijklmnopqrstuvwxyz1234567890",
    "__v": 0
  }
}
```

---

### 2. Login

**URL:**
```
POST http://localhost:3000/api/usuario/login
```

**Body (raw):**
```json
{
  "email": "juan@example.com",
  "contraseña": "miPassword123"
}
```

**Ejemplo de respuesta (éxito):**
```json
{
  "status": "success",
  "message": "Usuario logeado con exito",
  "payload": {
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

**Ejemplo de respuesta (error - usuario no existe):**
```json
{
  "status": "error",
  "message": "El usuario no existe"
}
```
*Status: 404 Not Found*

**Ejemplo de respuesta (error - contraseña incorrecta):**
```json
{
  "status": "error",
  "message": "Contraseña incorrecta"
}
```
*Status: 401 Unauthorized*

---

## 🧪 Cómo usar en Postman

### Configuración básica

1. Asegúrate de que el servidor esté corriendo (`npm start`)
2. Abre Postman
3. Para requests con Body (POST, PUT):
   - Selecciona el método HTTP correcto
   - Ingresa la URL completa
   - Ve a **Headers** y agrega: `Content-Type: application/json`
   - Ve a **Body**, selecciona **raw** y **JSON**
   - Pega el JSON del Body (raw) correspondiente
   - Clic en **Send**

4. Para requests sin Body (GET, DELETE):
   - Selecciona el método HTTP correcto
   - Ingresa la URL completa (con el ID si es necesario)
   - Clic en **Send**

---

## 📋 Resumen de rutas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/producto/traerProductos` | Obtener todos los productos |
| `GET` | `/api/producto/traerUnProductoEspecifico/:id` | Obtener un producto |
| `POST` | `/api/producto/agregarProducto` | Crear producto |
| `PUT` | `/api/producto/editarProducto/:id` | Editar producto |
| `DELETE` | `/api/producto/eliminarProducto/:id` | Eliminar producto |
| `POST` | `/api/usuario/register` | Registrar usuario |
| `POST` | `/api/usuario/login` | Iniciar sesión |

---

## 🔍 Códigos de estado HTTP

| Código | Significado |
|--------|-------------|
| `200 OK` | Petición exitosa |
| `201 Created` | Recurso creado exitosamente |
| `401 Unauthorized` | Contraseña incorrecta |
| `404 Not Found` | Recurso no encontrado |
| `503 Service Unavailable` | Error en el servidor |

---

## 🚨 Solución de problemas

| Error | Causa | Solución |
|-------|-------|----------|
| `Cannot GET/POST...` | Método HTTP incorrecto | Verifica el método (GET, POST, PUT, DELETE) |
| `404 Not Found` | URL incorrecta | Verifica la ruta completa |
| `400 Bad Request` | JSON inválido | Verifica el formato del Body |
| `503 Service Unavailable` | Error en el servidor | Revisa la consola del backend |
| `Network Error` | Backend no está corriendo | Ejecuta `npm start` |

---

## 📌 Notas importantes

1. Los IDs de MongoDB son ObjectId (ej: `6914d0e0eccd309ca34a961a`)
2. Las contraseñas se encriptan automáticamente al registrar
3. Para login, usa la contraseña original (el backend la compara con el hash)
4. El CORS está habilitado para todas las rutas (`origin: '*'`)
5. Todos los campos son requeridos según el modelo de datos
6. Para requests POST y PUT, siempre incluye el header: `Content-Type: application/json`
