# Flujo — Planificador

Flujo es una interfaz web para organizar tareas y eventos personales mediante un tablero visual y un calendario integrado.

## Funcionalidades

- Inicio de sesión y registro de usuarios.
- Tablero Kanban con los estados **Por hacer**, **En proceso**, **En revisión** y **Hecho**.
- Creación, actualización, eliminación y cambio de estado de tareas mediante arrastrar y soltar.
- Calendario mensual para crear, consultar, editar, eliminar y mover eventos.
- Gestión de nombre de usuario y cierre de sesión.
- Diseño adaptable a diferentes tamaños de pantalla.

## Páginas

- **`index.html`**: pantalla de acceso y registro.
- **`planner.html`**: tablero Kanban y panel lateral con el calendario.
- **`calendar.html`**: calendario interactivo utilizado dentro del panel del planner.

## Estructura del proyecto

```text
.
├── index.html
├── planner.html
├── calendar.html
├── static/
│   ├── css/
│   │   ├── planner.css
│   │   └── style.css
│   ├── img/
│   └── js/
│       ├── api.js
│       ├── app.js
│       ├── auth.js
│       ├── eventCalendar.js
│       ├── eventForm.js
│       ├── eventStorage.js
│       ├── eventView.js
│       ├── taskForm.js
│       ├── taskStorage.js
│       ├── taskView.js
│       └── taskmanager.js
└── .vscode/
    └── settings.json
```

## Organización JavaScript

- **`api.js`**: configura la URL del backend y centraliza las solicitudes autenticadas.
- **`auth.js`**: valida el formulario de acceso, administra inicio de sesión y registro y almacena la sesión.
- **`app.js`**: verifica la sesión e inicializa las vistas según la página abierta.
- **`taskmanager.js`**: coordina el ciclo de vida y el estado de las tareas.
- **`taskStorage.js`**: comunica las operaciones de tareas con la API.
- **`taskForm.js`**: valida y administra la creación y edición de tareas.
- **`taskView.js`**: representa las tarjetas, contadores y movimientos de arrastrar y soltar.
- **`eventCalendar.js`**: administra la colección de eventos y su sincronización con FullCalendar.
- **`eventStorage.js`**: comunica las operaciones de eventos con la API.
- **`eventForm.js`**: valida y administra la creación y edición de eventos.
- **`eventView.js`**: configura la vista de FullCalendar y las acciones sobre los eventos.

## Tecnologías

- HTML5 y CSS3.
- JavaScript sin framework ni proceso de compilación.
- Bootstrap 5.3.3.
- Bootstrap Icons 1.13.2.
- FullCalendar 7.1.3.
- Google Fonts.
- API REST de Spring Boot para autenticación, tareas y eventos.

Bootstrap, Bootstrap Icons, FullCalendar y las fuentes de Google se cargan desde CDN, por lo que se requiere conexión a internet para obtener estos recursos.

## Backend

Este frontend está desacoplado del backend y se comunica con una API REST independiente.

**Repositorio del backend:** [https://github.com/yulianaquinterob/flujo-backend.git]
