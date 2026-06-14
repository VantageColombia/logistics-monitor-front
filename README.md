# Logistics Monitor - Frontend

Aplicación construida con **Vue 3 + Vite**. Permite consultar servicios
logísticos, ver indicadores generales, aplicar filtros/búsqueda y revisar el
detalle de cada servicio, consumiendo la API del backend.

## Requisitos

- Node.js 18 o superior

## Instalación y ejecución local

1. Instala las dependencias:

   ```bash
   cd frontend
   npm install
   ```

2. Configura la URL del backend. Copia el archivo de ejemplo y ajústalo si es
   necesario:

   ```bash
   cp .env.example .env
   ```

   Por defecto apunta a `http://localhost:4000` (el backend en local).

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   La aplicación quedará disponible en `http://localhost:5173`.

> **Importante:** el backend debe estar corriendo para que la aplicación
> pueda cargar la información (ver carpeta `backend/`).

## Construcción para producción

```bash
npm run build
```

Esto genera la carpeta `dist/` lista para desplegar en cualquier servicio de
hosting estático.

## Estructura del proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── AppHeader.vue        # Encabezado + interruptor modo oscuro/claro
│   │   ├── DashboardCards.vue   # Tarjetas con indicadores generales
│   │   ├── FiltersBar.vue       # Filtros (estado, cliente, alarma) y búsqueda
│   │   ├── ServiceList.vue      # Tabla/listado responsive + paginación
│   │   ├── ServiceDetail.vue    # Panel lateral con el detalle del servicio
│   │   ├── RouteDisplay.vue     # Visualización de la ruta origen → destino
│   │   ├── StatusBadge.vue      # Etiqueta visual del estado del servicio
│   │   ├── AlarmBadge.vue       # Etiqueta visual del nivel de alarma
│   │   └── EmptyState.vue       # Estados de carga, error y sin resultados
│   ├── constants/status.js      # Colores y etiquetas de estados/alarmas
│   ├── services/api.js          # Funciones para consumir la API
│   ├── App.vue                  # Componente raíz: estado y orquestación
│   ├── main.js
│   └── style.css                # Variables de diseño (tema claro/oscuro)
├── index.html
├── .env.example
└── package.json
```

## Funcionalidades

- **Dashboard**: total de servicios, activos, en alarma y finalizados,
  calculados a partir de la información recibida desde la API.
- **Listado**: tabla en escritorio que se transforma en tarjetas en celular,
  con paginación.
- **Filtros**: por estado, cliente y nivel de alarma.
- **Búsqueda general**: por placa, conductor, origen o destino.
- **Detalle**: panel lateral (drawer) con la información completa del
  servicio, incluida la visualización de la ruta.
- **Modo oscuro / claro**: con preferencia guardada en el navegador.
- **Manejo de estados**: carga, error de conexión con la API y "sin
  resultados" al filtrar.

## Despliegue

Esta aplicación puede desplegarse en **Vercel** o **Netlify**:

1. Sube esta carpeta a un repositorio de GitHub.
2. Crea un nuevo proyecto en Vercel/Netlify apuntando al repositorio.
3. Configura:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Agrega la variable de entorno `VITE_API_URL` con la URL del backend ya
   desplegado (por ejemplo `https://logistics-monitor-api.onrender.com`).
