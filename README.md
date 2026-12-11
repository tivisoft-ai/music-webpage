# leovinz.com

Sitio estático de LeoVinz hecho en **Astro 5 + Tailwind CSS 4**, publicado gratis en **GitHub Pages**.
Todos los botones de contacto abren WhatsApp (+57 301 548 5944) con el mensaje ya escrito. El sitio no tiene formularios.

## 1. Probarlo en tu computador

Necesitas [Node.js 22](https://nodejs.org) o una versión más nueva.

```bash
npm install
npm run dev       # abre http://localhost:4321
npm run build     # genera la carpeta dist/
```

## 2. Lo que debes completar (todo en `src/config/site.ts`)

| Qué | Campo |
| --- | --- |
| Perfil de artista en Spotify, canal de YouTube y YouTube Music (opcional; si faltan, los botones llevan a "Siente") | `musica.spotify`, `musica.youtube`, `musica.youtubeMusic` |
| Instagram | `redes.instagram` |
| Último lanzamiento y canción más exitosa | `musica.ultima`, `musica.exito` |
| Reproductores con carga diferida | `musica.spotifyEmbed` (ej. `artist/XXXX`), `musica.youtubeVideoId`, `musica.cancionJuegoVideoId` |
| Juego: página en Itch.io (los tres botones llevan ahí) | `juego.url` |
| Precios (opcional) | `precios.*`: si se quedan en `null`, la página muestra "Cotiza por WhatsApp" |
| Rider técnico y press kit | `assets.riderPdf`, `assets.pressKit` |
| Google Analytics / Google Ads (opcional) | `analytics.*`: con los ID puestos, cada clic a WhatsApp cuenta como conversión |

Mientras un enlace esté vacío, su botón sale como "pronto" o lleva a la ficha del juego, para que nada quede roto.

### Logos e imágenes (`public/assets/`)
Los archivos que hay ahora son **provisionales**. Reemplázalos con tus archivos reales usando el mismo nombre, o cambia la ruta en `site.ts`:
- `logo-leovinz-blanco.svg`: logo blanco, para el fondo oscuro.
- `logo-leovinz-negro.svg`: logo negro.
- `pedaleando-sin-parar.svg`: ilustración del oso en bicicleta.
- `og-leovinz.jpg`: imagen de 1200×630 px que se ve al compartir el enlace en redes y WhatsApp.

### Videojuego
Los botones "Jugar Online", "Descargar APK" y "Descargar .EXE" llevan todos a la página del juego en Itch.io (`juego.url`). No subas archivos `.apk` ni `.exe` al repositorio: el `.gitignore` ya los bloquea.

## 3. Publicar en GitHub Pages

0. **Mueve `deploy.yml`** (está en la raíz del proyecto) a la carpeta `.github/workflows/`. Créala si no existe. Sin este paso, GitHub no publica el sitio.
1. Crea un repositorio en GitHub y sube esta carpeta a la rama `main`.
2. En GitHub, ve a **Settings → Pages → Source** y elige **GitHub Actions**.
3. En la misma pantalla, en **Custom domain**, escribe `leovinz.com`, guarda y marca **Enforce HTTPS** cuando aparezca la opción. Este paso es obligatorio: si publicas con Actions, el archivo `CNAME` no basta.
4. En el proveedor de tu dominio, crea estos registros DNS:
   - Cuatro registros `A` para `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Un registro `CNAME` para `www` que apunte a `TU-USUARIO.github.io`
5. Cada `git push` a `main` vuelve a publicar el sitio solo, con `.github/workflows/deploy.yml`.

## 4. Google Search Console

El sitio ya genera solo el sitemap (`/sitemap-index.xml`) y el `robots.txt` cada vez que se compila. Con el sitio ya publicado en `https://leovinz.com`:

1. Entra a [search.google.com/search-console](https://search.google.com/search-console) y pulsa **Añadir propiedad**.
2. Elige **Dominio**, escribe `leovinz.com` y copia el registro **TXT** que te da Google.
3. Pega ese TXT en el DNS de tu dominio (nombre `@`) y pulsa **Verificar**. Puede tardar unos minutos.
   - Alternativa sin tocar el DNS: elige **Prefijo de URL** con `https://leovinz.com/`, método **Etiqueta HTML**, pega el código en `googleSiteVerification` de `src/config/site.ts` y vuelve a publicar.
4. En el menú **Sitemaps**, escribe `sitemap-index.xml` y pulsa **Enviar**.
5. En la barra superior (**Inspección de URLs**) pega `https://leovinz.com/` y pulsa **Solicitar indexación**. Repite con las páginas más importantes.

Las páginas `/lp/...` y `/sticker/` llevan `noindex` y no están en el sitemap a propósito.

## 5. Mapa del sitio

| Ruta | Para qué sirve |
| --- | --- |
| `/` | Portada: artista, tarjeta del sticker y del juego, música y shows. **El QR del sticker apunta aquí** (`leovinz.com`) |
| `/musica-original/` | Discografía, videoclips y press kit |
| `/juego/` | Ficha completa de "Pedaleando sin parar" |
| `/musica-eventos-bogota/` | Página pilar de SEO local, con menú completo |
| `/lp/musica-eventos-bogota/` | **Versión para Google Ads**: sin menú y `noindex` |
| `/eventos-fin-de-ano/` | Landing de Google Ads para fiestas de empresa |
| `/servicios/` y sus 3 subpáginas | Corporativos, bares y hoteles, matrimonios |
| `/formatos-y-repertorio/` | Alineaciones, repertorio y rider técnico |
| `/booking/` | Contacto por tipo de evento |
| `/blog/` y sus 5 artículos | SEO y AEO, con FAQ estructurado |

Para escribir un artículo nuevo, crea un archivo `.md` en `src/content/blog/` con el mismo encabezado (frontmatter) que los existentes.
# music-webpage
