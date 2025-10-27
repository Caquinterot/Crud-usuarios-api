# 🚀 CRUD de Usuarios con Node.js y Express

Este proyecto implementa una **API RESTful** desarrollada con **Node.js**, **Express**, y **UUID**, que permite realizar operaciones **CRUD (Crear, Leer, Actualizar y Eliminar)** sobre usuarios.  

Está diseñada con una arquitectura modular, fácil de mantener y **lista para desplegar en Render.com**, además de poder conectarse con un frontend hecho en **React**.

---

## 📦 Tecnologías utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [CORS](https://www.npmjs.com/package/cors)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [uuid](https://www.npmjs.com/package/uuid)
- [Nodemon](https://www.npmjs.com/package/nodemon) *(para desarrollo local)*

---

## 📁 Estructura del proyecto

CRUD_DB/
├── src/
│ ├── config/
│ │ └── env.js # Configuración de variables de entorno
│ ├── db/
│ │ └── users.db.js # Base de datos simulada con un array en memoria
│ ├── routes/
│ │ ├── users.routes.js # Rutas CRUD de usuarios
│ │ └── index.js # Integración de rutas principales
│ └── index.js # Archivo principal del servidor Express
├── .env # Variables de entorno locales
├── .gitignore # Archivos ignorados por Git
├── nodemon.json # Configuración de reinicio automático
├── package-lock.json
├── package.json
└── README.md

## ⚙️ Configuración del entorno

1️⃣ Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
PORT=4000
APP_NAME=CRUD Usuarios API

npm install
npm run dev
npm start

