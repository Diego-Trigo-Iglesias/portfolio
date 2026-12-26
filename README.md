# Portfolio de Diego Trigo Iglesias

[![Deploy](https://github.com/Diego-Trigo-Iglesias/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Diego-Trigo-Iglesias/portfolio/actions/workflows/deploy.yml)

Portfolio personal, en español e inglés, con una escena 3D que acompaña el recorrido.

**[Ver la web](https://diego-trigo-iglesias.github.io/portfolio/)**

![Portada del portfolio](public/meta/og.jpg)

## Tecnologías

Vue 3, TypeScript, Vite, Three.js, GSAP, Lenis y SCSS. Se publica en GitHub Pages con GitHub Actions.

## Desarrollo

Requiere Node.js 22.12 o superior.

```bash
npm install
npm run dev
```

| Comando           | Qué hace                                 |
| ----------------- | ---------------------------------------- |
| `npm run build`   | Comprueba los tipos y compila en `dist/` |
| `npm run preview` | Sirve la versión compilada               |
| `npm test`        | Ejecuta los tests                        |
| `npm run format`  | Da formato al código                     |

Cada envío a `main` pasa los tests y se publica.

## Estructura

```
src/
├── content/      Proyectos y datos de contacto
├── features/     Portada y ficha de proyecto
├── components/   Componentes compartidos
├── three/        Escena 3D
├── animations/   Cámara y animaciones de scroll
├── i18n/         Textos de la web y del CV, un fichero por idioma
└── utils/        Rutas, recursos y preferencias
```

Todos los textos están en [`es.json`](src/i18n/messages/es.json) y [`en.json`](src/i18n/messages/en.json): si falta uno en algún idioma, fallan la comprobación de tipos y los tests.

Para añadir un proyecto, edita [`src/content/projects.ts`](src/content/projects.ts) y escribe sus textos en los dos idiomas. Los destacados necesitan una captura 16:9 en `public/projects`.

## Comportamiento

- La página se muestra en cuanto tiene los textos. La escena 3D carga aparte y, si el navegador no tiene WebGL, el resto funciona igual.
- Con la preferencia de movimiento reducido no hay desplazamiento suave ni recorridos de cámara.
- `404.html` permite abrir directamente enlaces como `/project/casa-3d`.

## Attribution

This project is inspired by the portfolio of **David Heckhoff** ([david-hckh.com](https://david-hckh.com)),  
whose original code served as the architectural foundation.  
A substantial transformation has been made: branding, content, 3D scene, projects, and over 80% of the codebase.

Original concept by [David Heckhoff](https://david-hckh.com)

## License

Private project. Original code (c) David Heckhoff.  
Transformations and original content (c) Diego Trigo Iglesias.  
Personal and educational use.
