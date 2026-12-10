# Seguridad

ZentryHost está planteado inicialmente para un único administrador.

## Requisitos mínimos antes de producción

- Autenticación robusta y segundo factor.
- HTTPS para todo acceso.
- Secretos fuera del repositorio y fuera del bundle del navegador.
- Permisos mínimos para backend y agente.
- Aislamiento por contenedor y límites de recursos.
- Validación de entradas y protección frente a CSRF/SSRF.
- Registros de auditoría para acciones administrativas.
- Copias de seguridad y prueba de restauración.
- Actualizaciones periódicas del sistema y dependencias.

No publicar el panel como un servicio funcional hasta implementar y probar estos controles.
