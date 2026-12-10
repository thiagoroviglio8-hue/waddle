# Backend — pendiente de implementación

El backend será una API independiente del frontend de Vercel.

## Responsabilidades previstas

- Inicio y cierre de sesión del administrador.
- Gestión de aplicaciones: crear, iniciar, detener, reiniciar y eliminar.
- Lectura de estado, consumo de CPU/RAM y registros.
- Gestión segura de variables de entorno.
- Comunicación autenticada con el nodo de ejecución.

## Requisitos de seguridad

- HTTPS obligatorio.
- Sesiones seguras y protección CSRF cuando corresponda.
- Validación de entrada y autorización en cada operación.
- Límites de recursos por aplicación.
- No aceptar comandos arbitrarios del navegador.
- No exponer el socket de Docker ni credenciales del nodo.

No existe todavía una API funcional en esta carpeta.
