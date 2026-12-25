# Postal de Navidad 2026

Proyecto estático (HTML/CSS/JS), sin PIN, sin panel y sin Google Sheets.

## Lo que debes cambiar (todo en `js/config/event.js`)
- `names.from`, `texts.quoteSign`, `texts.thanksSign`: tu nombre.
- `texts.*`: deseos, mensajes y consejos.
- La portada, la bola de nieve, la chimenea y el árbol son dibujos (no usan fotos). Las fotos se cambian en `photos` (sobre, postal, cuenta regresiva y final).
- `photos`: fotos de portada, sobre, rasca, postal y gracias.
- `music.src`: tu villancico (`assets/audio/musica.mp3`).

## Vista previa en WhatsApp
En `index.html`, bloque OG: cambia `TU-DOMINIO` por tu dominio de Vercel (3 líneas: og:image, og:url, twitter:image) y reemplaza `assets/images/vista-previa.jpg` si quieres.
Si WhatsApp no muestra la foto, prueba el enlace con `?v=2` al final.

## Publicar
git init · git add . · git commit · git push → importar el repositorio en Vercel (sin build, carpeta raíz).

## Efectos
1. Bola de nieve mágica (sale un muñeco de nieve, Papá Noel, reno, árbol, jengibre, regalo o bastón al agitar; textos en `texts.globeChars`)
2. Chimenea con 4 medias (`texts.stockings`)
3. Árbol con cinta roja y regalos (se enciende al tocarlo)
4. Estrella fugaz con deseos (`texts.wishes`)
