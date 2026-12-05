# Bienestar Psicológico | Cibertec Lima Centro

Plataforma web de bienestar psicológico desarrollada como proyecto académico. Ofrece información sobre servicios de orientación, profesionales y solicitudes de citas mediante una interfaz interactiva y adaptable.

El proyecto original fue desarrollado con HTML, CSS y JavaScript, y posteriormente migrado a **React + Vite + React Router**.

> Proyecto académico de frontend. No cuenta con backend ni base de datos; las funcionalidades son demostrativas.

## Tecnologías

- React
- Vite
- JavaScript
- React Router
- CSS
- pnpm

## Instalación y ejecución

Requisitos: Node.js y pnpm.

```bash
pnpm install
pnpm dev
```

Otros comandos disponibles:

```bash
pnpm lint
pnpm build
pnpm preview
```

## Rutas de navegación

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/servicios` | Servicios |
| `/psicologos` | Psicólogos |
| `/reserva` | Reserva |

La página de servicios admite navegación mediante anclas, y la página de reserva recibe parámetros de servicio y psicólogo mediante la URL.

Las rutas desconocidas redirigen al inicio.

## Estructura del proyecto

```text
public/
└── imagenes/

src/
├── App.jsx
├── main.jsx
├── index.css
├── styles/
├── components/
│   ├── layout/
│   └── ui/
├── data/
├── hooks/
├── utils/
└── pages/
    ├── Inicio/
    ├── Servicios/
    ├── Psicologos/
    └── Reserva/
```

## Organización de estilos

Los estilos de cada página están aislados mediante `:where(.pagina-<nombre>)`.

Esto evita conflictos entre clases compartidas que originalmente tenían diferentes definiciones en las hojas de estilo.

El uso de `:where()` permite mantener una especificidad baja y conservar el comportamiento de la cascada CSS.

## Autoría

Proyecto académico desarrollado en Cibertec Lima Centro.
