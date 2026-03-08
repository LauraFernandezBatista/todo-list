# Todo List Full Stack

Aplicación **full stack de gestión de tareas** con autenticación de usuarios.

El proyecto incluye un **frontend en React** y un **backend en Node.js con Express**, utilizando **MongoDB** como base de datos para almacenar usuarios y tareas.

Los usuarios pueden registrarse, iniciar sesión y gestionar sus tareas (crear, editar y eliminar).

---

# Tecnologías

Frontend

* React
* Vite
* Axios

Backend

* Node.js
* Express
* MongoDB
* Mongoose
* JWT para autenticación

---

# Estructura del proyecto

```
todo-list
│
├── todo-app        # Frontend (React)
└── todo-backend    # Backend (Node.js + Express + MongoDB)
```

---

# Requisitos

Antes de ejecutar el proyecto necesitas tener instalado:

* Node.js
* npm
* MongoDB

MongoDB debe estar ejecutándose en local en el puerto **27017**.

---

# Instalación

Clona el repositorio:

```
git clone https://github.com/LauraFernandezBatista/todo-list.git
```

Entra en la carpeta del proyecto:

```
cd todo-list
```

---

# Ejecutar el backend

Entra en la carpeta del backend:

```
cd todo-backend
```

Instala dependencias:

```
npm install
```

Asegúrate de que MongoDB esté ejecutándose.

Después inicia el servidor:

```
node server.js
```

El backend se ejecutará en:

```
http://localhost:4000
```

---

# Ejecutar el frontend

Abre otra terminal y entra en la carpeta del frontend:

```
cd todo-app
```

Instala dependencias:

```
npm install
```

Inicia el servidor de desarrollo:

```
npm run dev
```

El frontend estará disponible normalmente en:

```
http://localhost:5173
```

---

# Funcionalidades

* Registro de usuario
* Inicio de sesión con autenticación JWT
* Crear tareas
* Editar tareas
* Eliminar tareas
* Persistencia de datos en MongoDB

---

