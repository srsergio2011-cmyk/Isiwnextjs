# ISWIW

**I Search What I Want** es un buscador web independiente construido con Next.js y TypeScript. Combina un índice propio con proveedores externos para ampliar y complementar los resultados.

## Cómo funciona

ISWIW reúne resultados de dos fuentes:

- **Índice propio:** contenido recopilado y mantenido por el proyecto.
- **APIs de búsqueda externas:** Brave Search y Google y DuckDuckGo mediante SerpApi, según la configuración disponible.

La integración de proveedores permite ofrecer resultados sin depender exclusivamente del índice propio. Las claves de API se configuran en el servidor y no deben exponerse al navegador.

La búsqueda incluye categorías web y noticias, búsqueda segura y paginación. La disponibilidad, el número de resultados y los límites dependen del proveedor y de la cuenta configurada. Si un proveedor no está configurado o devuelve un error, la aplicación muestra un aviso en la página de resultados.

## Requisitos

- Node.js 20.9 o posterior
- npm 10 o posterior
- Claves de API de los proveedores que quieras habilitar:
  - [Brave Search API](https://brave.com/search/api/)
  - [SerpApi](https://serpapi.com/) para Google y DuckDuckGo

## Instalación y ejecución local

1. Clona el repositorio y entra en la carpeta:

   ```bash
   git clone https://github.com/srsergio2011-cmyk/Isiwnextjs.git
   cd Isiwnextjs
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Crea el archivo local de variables de entorno:

   ```bash
   cp .env.example .env.local
   ```

4. Añade las claves de los proveedores que vayas a utilizar. Por ejemplo:

   ```env
   BRAVE_SEARCH_API_KEY=tu_clave_de_brave
   SERPAPI_API_KEY=tu_clave_de_serpapi
   ```

   `.env.example` incluye la variable de Brave; añade `SERPAPI_API_KEY` si vas a usar Google o DuckDuckGo. No compartas ni subas `.env.local`.

5. Inicia el servidor de desarrollo y abre [http://localhost:3000](http://localhost:3000):

   ```bash
   npm run dev
   ```

Para comprobar los tipos y generar una compilación de producción:

```bash
npm run typecheck
npm run build
npm start
```

## Configuración

| Variable | Uso |
| --- | --- |
| `BRAVE_SEARCH_API_KEY` | Clave privada de Brave Search API. |
| `SERPAPI_API_KEY` | Clave privada de SerpApi para búsquedas de Google y DuckDuckGo. |

Configura solo las variables correspondientes a los proveedores habilitados. Mantén todas las claves en variables de entorno del servidor; no uses prefijos `NEXT_PUBLIC_` para secretos.

## Desarrollo futuro

El índice propio y las integraciones con proveedores son componentes distintos y pueden evolucionar de forma independiente. Las mejoras del índice pueden incluir ampliar la cobertura, actualizar documentos y optimizar la relevancia; las integraciones externas siguen sujetas a sus APIs, límites y condiciones de uso.
