# Bienestar Psicológico · Cibertec Lima Centro (React)

Migración del sitio original en HTML/CSS/JS a **React + Vite + React Router**.

## Comandos (pnpm)

```bash
pnpm install     # instala las dependencias (respeta pnpm-lock.yaml)
pnpm dev         # servidor de desarrollo
pnpm lint        # revisión con ESLint
pnpm build       # compilación de producción (carpeta dist/)
pnpm preview     # prueba local de la compilación
```

## Rutas

| Ruta          | Página                                          |
| ------------- | ----------------------------------------------- |
| `/`           | Inicio                                          |
| `/servicios`  | Servicios (admite anclas: `#manejo-del-estres`) |
| `/psicologos` | Psicólogos                                      |
| `/reserva`    | Reserva (admite `?servicio=` y `?psicologo=`)   |

Cualquier otra ruta redirige a Inicio.

## Estructura

```
public/imagenes/        Imágenes del proyecto (mismas rutas que el original)
src/
  App.jsx               Rutas
  main.jsx              Punto de entrada (BrowserRouter)
  index.css             Estilos globales (importa styles/)
  styles/               base.css (reset, cabecera, pie) y animaciones.css
  components/
    layout/             Cabecera, Pie, Pagina (estructura común), ScrollARuta
    ui/                 Banner, Revelar, Ventana (modal), Desplegables, Contador…
  data/                 Psicólogos, servicios, contacto y textos (fuente única)
  hooks/                useVisible, useContador, useFalloImagen
  utils/                Fechas, iconos y preferencia de movimiento
  pages/
    Inicio/  Servicios/  Psicologos/  Reserva/   (cada una con su CSS)
```

## Estilos

Los estilos de cada página están **aislados** con `:where(.pagina-<nombre>)`, porque
en el sitio original varias hojas definían las mismas clases con valores distintos
(`.banner`, `.ventana`, `.onda`…) y en una aplicación de una sola página chocarían.
`:where()` no aumenta la especificidad, así que la cascada se mantiene igual que
en el original.
