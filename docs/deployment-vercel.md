# Publicar ZentryHost en Vercel

1. Inicia sesión en Vercel y elige **Add New → Project**.
2. Importa el repositorio `thiagoroviglio8-hue/waddle`.
3. Selecciona Vite como framework si Vercel no lo detecta automáticamente.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Pulsa Deploy.

No hacen falta variables de entorno para esta primera versión visual.

## Dominio

Puedes comenzar con el subdominio gratuito `*.vercel.app`. Un dominio propio se puede asociar más adelante desde la configuración del proyecto.

## Backend

Cuando exista una API desplegada por separado, se configurará su URL como variable de entorno pública del frontend (por ejemplo, `VITE_API_URL`). Nunca guardes secretos en variables `VITE_*`: esas variables pueden quedar visibles en el navegador.
