# ZentryHost

Panel privado para administrar bots y aplicaciones 24/7. El proyecto está pensado inicialmente para un único administrador.

## Objetivo

- Publicar la web y la interfaz del panel en Vercel.
- Construir una API/backend independiente para administrar instancias.
- Ejecutar los procesos de forma aislada en un servidor propio mediante contenedores.
- Preparar soporte para Node.js, Python, Java, PHP, Ruby y Go.

> Estado: fase inicial. La web actual es una interfaz de presentación/prototipo; todavía no ejecuta bots, no autentica usuarios y no está conectada a un backend.

## Estructura

- `src/`: aplicación web React.
- `docs/`: arquitectura y guías.
- `backend/`: documentación inicial de la API.
- `docker/`: planificación de ejecución aislada.
- `runtimes/`: matriz de lenguajes.
- `security/`: requisitos de seguridad.

## Desarrollo local

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev
```

Para compilar:

```bash
npm run build
npm run preview
```

## Publicación en Vercel

Importa este repositorio en Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.

Consulta [docs/deployment-vercel.md](docs/deployment-vercel.md).

## Importante sobre la arquitectura

Vercel aloja la página y el frontend. No debe utilizarse como proceso persistente para bots 24/7. Los bots deberán ejecutarse en un servidor separado, administrado por un backend seguro.

## Privacidad

Este repositorio no debe contener contraseñas, tokens, claves privadas, credenciales de Discord ni archivos `.env` reales.
