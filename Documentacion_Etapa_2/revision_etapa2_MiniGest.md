# Retroalimentación — MiniGestor, Etapa 2

## Resultado

| Criterio | Peso | Nivel | Puntos obtenidos | Evidencia y razón |
|---|---:|---:|---:|---|
| Implementación de arquitectura | 4% | 3/4 | 3,00 | Se entrega backend Django, frontend React, configuración y documentación de arquitectura; la implementación coincide en general con lo descrito. |
| Funcionalidad principal | 5% | 3/4 | 3,75 | Hay módulos funcionales de ventas, inventario, usuarios y agente, además de enlace a video. La ejecución no se reprodujo en esta revisión. |
| Backend y API | 3% | 3/4 | 2,25 | El backend incluye servicios y pruebas por módulos, autenticación y permisos; no se ejecutaron pruebas ni se validó la integración en vivo. |
| Frontend y UI/UX | 3% | 3/4 | 2,25 | Se implementa navegación de gestión y se añadieron breakpoints, foco visible y reducción de movimiento. Falta sincronizar la evidencia visual con la versión actual y demostrar accesibilidad de extremo a extremo. |
| Base de datos | 2% | 4/4 | 2,00 | Se incluye configuración de persistencia y un conjunto amplio de datos iniciales, muy superior al mínimo de 50; la documentación cubre preparación de datos. |
| Integración de componentes | 2% | 3/4 | 1,50 | Frontend, backend, base de datos y módulos de negocio están conectados en el código. Hace falta evidencia reproducible de los flujos completos. |
| Agente | 2% | 3/4 | 1,50 | El agente ofrece análisis de reposición/recomendaciones y contempla respuesta de contingencia cuando Gemini no está disponible. Deben quedar claros los límites y la procedencia de sus recomendaciones. |
| ETL | 1,5% | 3/4 | 1,125 | El proceso de carga está documentado e implementado como parte del trabajo con datos; falta evidencia directa de su primera ejecución funcional en el paquete revisado. |
| SDD y evolución de especificaciones | 1% | 3/4 | 0,75 | Se entrega documento actualizado, ADR, registro de cambios, README, minuto y enlace de video. Algunas capturas/documentos parecen anteriores a la paleta que muestra el historial del repositorio. |
| **Total** | **22,5%** |  | **18,125 / 22,5** |  |
| **Nota normalizada** |  |  | **80,6 / 100** |  |

## Contraste con Etapa 1

**Corregido o mejorado**

- El prototipo ya tiene reglas responsive para varios anchos y soporte de reducción de movimiento, atendiendo la objeción anterior al enfoque desktop-first.
- El frontend y backend distinguen los permisos de Administrador y Cajero, incluyendo restricciones de navegación y de administración de usuarios; esto mejora la ambigüedad de roles del acceso demo reportado en Etapa 1.
- La base de datos y el dominio de inventario se desarrollan con más detalle; la entrega incorpora compras, movimientos, reportes y administración.
- Se documenta el uso de Gemini y una respuesta de contingencia basada en reglas.

**Pendiente de cerrar**

- La corrección de credenciales/rol debe quedar demostrada: el acceso utilizado en la beta anterior terminaba como “Cajero Demo” aunque se anunciara como administrador. Documenten las cuentas de prueba actuales y demuestren que cada una obtiene el rol y las funciones previstos.
- El modelo y las pantallas deben mantenerse sincronizados: ya hay más cobertura, pero Etapa 3 debe dejar trazabilidad entre requerimientos, entidades, permisos, flujos y pruebas.
- En el historial Git figura una actualización de paleta fusionada el 25 de noviembre, después de la fecha límite indicada en el enunciado (21 de noviembre). Identifiquen en el registro qué cambió después de la entrega y actualicen capturas y documentos para que indiquen la versión que representan.

## Anotaciones de frontend y UI/UX

### P1 — Mantener una sola fuente visual de verdad

La especificación visual todavía muestra la paleta morada, mientras el código y el historial describen una paleta de tres tonos. Actualicen las capturas, tokens y ejemplos para que la documentación represente la misma versión que se entrega. Definan tokens semánticos para fondo, superficie, texto, acción, éxito, advertencia y error; no asignen significado solo por color.

### P1 — Verificar el flujo de acceso por rol

Aseguren que la pantalla de inicio, errores de credenciales, cierre de sesión, expiración de sesión y redirecciones sean coherentes con Administrador y Cajero. El usuario debe saber qué cuenta usa y por qué una función no está disponible. No expongan mensajes que revelen datos sensibles.

### P1 — Completar accesibilidad de formularios y avisos

Se observan etiquetas y controles con nombres accesibles, foco visible y soporte de movimiento reducido. Comprueben con teclado y lector de pantalla los formularios de categorías, usuarios y ventas: foco en errores, asociación de mensajes con campos, confirmación de acciones y anuncio de notificaciones. Los botones con iconos o “×” deben conservar un nombre comprensible.

### P2 — Hacer legibles tablas densas en móvil

Hay envolturas de tabla con desplazamiento y breakpoints, una buena decisión para datos administrativos. En móvil, anuncien que la tabla puede desplazarse, mantengan visibles los encabezados y aseguren que acciones por fila no queden fuera de alcance. Permitan una presentación alternativa cuando una tabla tenga demasiadas columnas.

### P2 — Distinguir recomendaciones de hechos

El agente combina una respuesta externa de Gemini y un fallback local. La interfaz debe indicar cuál fuente produjo el resultado, cuándo se calculó y qué datos utilizó. Presenten sugerencias como apoyo a la decisión, con contexto suficiente para que el cajero valide la recomendación antes de aplicarla.

## Acciones prioritarias para Etapa 3

1. Alinear screenshots, documento, tokens de diseño y código con la misma versión visual.
2. Adjuntar una demostración que pruebe inicio de sesión con ambos roles y el bloqueo correcto de acciones no autorizadas.
3. Demostrar un ciclo completo de venta, actualización de inventario, reporte y operación del agente, incluyendo el fallback.
4. Mostrar la ejecución del ETL/carga y el total de datos de prueba en la base.
5. Añadir validación con teclado, lector de pantalla y contraste medido; revisar especialmente tablas, modales y notificaciones.
6. Registrar claramente los cambios posteriores a la fecha de entrega y la versión que se evalúa.

La entrega corrige varios problemas importantes de la beta inicial y presenta un sistema más completo. La calificación reconoce ese progreso; la siguiente mejora clave es alinear evidencia, versión visual y funcionamiento demostrable.

