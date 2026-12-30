# ISWIW

**I Search What I Want** — buscador web independiente construido con Next.js y TypeScript.

> Versión 3.0: la aplicación consulta resultados web reales mediante la API de Brave Search, Google y Duck Duck Go .y ya es
> un rastreador con índice propios: La clave de Brave se mantiene en el servidor y nunca se envía al navegador.

## Requisitos

- Node.js 20.9 o posterior
- npm 10 o posterior
- Una clave de API de Brave Search: [brave.com/search/api](https://brave.com/search/api/)

## Instalación y ejecución local

1. Clona el repositorio y entra en la carpeta:

   ```bash
   git clone https://github.com/srsergio2011-cmyk/Isiwnextjs.git
   cd Isiwnextjs
   ```

2. Instala las dependencias. Este comando completa también `package-lock.json` con las dependencias transitivas:

   ```bash
   npm install
   ```

3. Crea `.env.local` a partir de la plantilla y añade tu clave de Brave:

   ```bash
   cp .env.example .env.local
   ```

   Edita `.env.local` y asigna tu clave a `BRAVE_SEARCH_API_KEY`. No compartas ni subas este archivo.

4. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abre [http://localhost:3000](http://localhost:3000).

Para una compilación de producción ejecuta `npm run build` y después `npm start`. Puedes comprobar los tipos con `npm run typecheck`.

## Búsqueda actual

- Búsqueda web real usando Brave Search API, Duck Duck Go y Google.
- Filtro por categoría: web o noticias.
- Filtro de búsqueda segura.
- Paginación de resultados (hasta diez páginas, según el límite de paginación del proveedor).
- Estados de carga durante la navegación, errores visibles y estado sin resultados.

La disponibilidad, los límites y las condiciones de uso dependen de la cuenta y del proveedor. Si la clave falta o la API responde con error, ISWIW muestra un mensaje en la página de búsqueda.

## Configuración

| Variable | Descripción |
| --- | --- |
| `BRAVE_SEARCH_API_KEY` | Clave privada de Brave Search API; solo se lee en el servidor. |
SERPAPI_API_KEY` (Para Google y Duck Duck Go)
(Solo se lee en el servidor)
## Estructura principal

```text
src/
├── app/
│   ├── search/page.tsx  # Resultados, filtros, errores y paginación
│   ├── layout.tsx       # Layout global y estilos
│   └── page.tsx         # Inicio
├── components/
│   └── search-form.tsx  # Formulario y estado de carga
└── lib/
    └── brave-search.ts  # Cliente del proveedor, ejecutado en servidor
```

## Siguiente etapa (4.0

La búsqueda propia requiere construir por separado un rastreador que respete `robots.txt` y las condiciones de cada sitio, una cola de trabajos, almacenamiento, extracción de contenido e índice de búsqueda. Esta versión usa un proveedor externo para ofrecer resultados web reales mientras ISWIW evoluciona hacia esa arquitectura, aparte de arreglar Bugs menores en Next js, Sharp y Postcss
