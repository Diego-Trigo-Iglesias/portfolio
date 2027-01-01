# Portfolio de Diego Trigo Iglesias

[![Deploy](https://github.com/Diego-Trigo-Iglesias/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Diego-Trigo-Iglesias/portfolio/actions/workflows/deploy.yml)

Portfolio personal, en español e inglés. Un banco de hasta 6500 peces en 3D nada junto y cambia de figura al recorrer la página: un pez gigante, una corriente de datos, un remolino y un saludo.

**[Ver la web](https://diego-trigo-iglesias.github.io/portfolio/)**

![Portada del portfolio](public/og.jpg)

## Tecnologías

HTML, CSS y JavaScript, con [Three.js](https://threejs.org) para la escena 3D y esbuild para empaquetarla. Los modelos, los shaders, las letras y el logo están hechos para esta web. Se publica en GitHub Pages con GitHub Actions.

## Desarrollo

Requiere Node.js 22 o superior.

```bash
npm install
npm run dev
```

| Comando         | Qué hace                                             |
| --------------- | ---------------------------------------------------- |
| `npm run dev`   | Genera la web y la sirve en `localhost:3000`         |
| `npm run build` | Genera la web en `dist/`, con el sitemap y robots |
| `npm test`      | Comprueba textos, enlaces, metadatos y dependencias  |

Cada envío a `main` se publica. El build genera también `sitemap.xml` y `robots.txt`.

## Estructura

```
content/        Proyectos y textos, un fichero por idioma
public/         Imágenes e iconos
src/pages.js    Plantillas de las páginas
src/styles.css  Estilos
src/letters.js  Alfabeto de los títulos
src/school.js   Escena 3D
```

Para añadir un proyecto, edita [`projects.js`](content/projects.js) y escribe sus textos en [`es.json`](content/es.json) y [`en.json`](content/en.json). Los destacados necesitan una captura 16:9 en `public/projects`; las capturas extra de la ficha van en `gallery` (mismo formato).

## Comportamiento

- Los textos se ven al momento. La escena 3D carga después y, si el navegador no tiene WebGL, el resto funciona igual.
- En un equipo lento, la escena baja sola el número de peces y la resolución.
- Con la preferencia de movimiento reducido, los peces se quedan quietos y solo cambian de figura al avanzar.

## Licencia

© Diego Trigo Iglesias. Three.js tiene licencia MIT.
