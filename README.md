# 💪 FitnessPro

Aplicación web progresiva (PWA) para el seguimiento de rutinas de entrenamiento. Funciona sin instalación, directamente en el navegador, y puede instalarse como app en cualquier dispositivo móvil.

## Características

- **3 días de entrenamiento** predefinidos: Empuje (Push), Jalón (Pull) y Piernas & Core
- **Timer interactivo** con cronómetro, cuenta regresiva de descanso y anillo SVG de progreso
- **Registro de peso corporal** con gráfico histórico
- **Progresión por ejercicio**: seguimiento de peso levantado, repeticiones y duración a lo largo del tiempo
- **Historial de entrenamientos** con estadísticas al finalizar cada sesión
- **Editor de rutinas**: agregá, editá y reordenás ejercicios desde la interfaz
- **Backup y restauración** de datos en formato JSON
- **Sonidos de alerta** generados con Web Audio API (sin archivos externos)
- **Soporte offline** via Service Worker
- **Instalable como PWA** en Android e iOS

## Estructura del proyecto

```
fitnesspro/
├── index.html      # Markup principal y overlays (timer, picker de ejercicios)
├── app.js          # Lógica completa: rutinas, timer, perfil, gráficos, PWA
├── styles.css      # Estilos con custom properties CSS (tema oscuro, mobile-first)
├── sw.js           # Service Worker para soporte offline
├── manifest.json   # Web App Manifest
└── icon.svg        # Ícono de la aplicación
```

## Uso

No requiere instalación ni build. Abrí `index.html` directamente en el navegador, o serví la carpeta con cualquier servidor estático:

```bash
npx serve .
# o
python -m http.server
```

Para instalar como app en el celular, abrí la URL desde Chrome/Safari y usá la opción **"Agregar a pantalla de inicio"**.

## Dependencias (CDN)

Cargadas desde CDN y cacheadas por el Service Worker:

| Librería | Uso |
|---|---|
| [Tailwind CSS v3](https://cdn.tailwindcss.com) | Utilidades CSS |
| [SweetAlert2 v11](https://sweetalert2.github.io) | Diálogos y alertas |
| [Chart.js v4](https://www.chartjs.org) | Gráficos de peso y progresión |
| [Lucide Icons](https://lucide.dev) | Íconos SVG |

## Tecnologías

- HTML5 + CSS3 + JavaScript vanilla (ES2020+)
- Web Audio API (beeps de alerta sin archivos de audio)
- SVG animado para el anillo de progreso del timer
- `localStorage` para persistencia de datos
- Service Worker + Web App Manifest (PWA)

## Idioma

La interfaz está en **español rioplatense**. Todo el texto de usuario debe mantenerse en español.
