# Arquitectura prevista

## Componentes

1. **Frontend (Vercel):** web pública o acceso privado al panel. Vercel sirve los archivos estáticos compilados.
2. **Backend/API (servidor independiente):** autentica al administrador, valida solicitudes y coordina las operaciones.
3. **Nodo de ejecución:** servidor Linux donde se ejecutan las aplicaciones en contenedores aislados.
4. **Base de datos:** almacena usuarios administrativos, aplicaciones, configuración y metadatos.
5. **Observabilidad:** métricas, registros y estado de cada instancia.

## Flujo previsto

El navegador solicita una acción a la API mediante HTTPS. La API comprueba la sesión y los permisos, valida límites y solicita al agente del nodo una operación permitida. El nodo ejecuta la tarea dentro del contenedor correspondiente y devuelve el resultado.

## Separación importante

Vercel no mantiene procesos de bots 24/7. El frontend y la ejecución persistente son servicios distintos. No se debe exponer Docker directamente a Internet ni dar al frontend acceso al socket de Docker.

## Estado

Esta arquitectura es una propuesta inicial, no una implementación operativa. Proveedor, sistema operativo, recursos y tecnología definitiva del backend quedan pendientes de confirmar.
