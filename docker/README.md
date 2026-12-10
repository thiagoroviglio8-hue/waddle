# Nodo de ejecución — planificación

Los procesos persistentes deberán ejecutarse en un servidor independiente, preferentemente Linux, mediante contenedores aislados.

Cada aplicación deberá tener:
- Imagen/runtime controlado.
- Usuario sin privilegios.
- Límites de CPU, memoria y almacenamiento.
- Directorio de datos propio.
- Política de red restrictiva.
- Reinicio controlado y registros con rotación.

No ejecutar contenedores privilegiados ni montar el socket Docker dentro de aplicaciones de usuarios. Esta carpeta aún no contiene un agente de ejecución funcional.
