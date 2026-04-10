# Lista de Tareas con Funcionalidad Offline para la Unidad 8 de Desarrollo Cliente

## Descripción
Aplicación web de lista de tareas que permite añadir, completar y eliminar tareas.
Los datos persisten entre sesiones gracias a localStorage y funciona sin conexión
a internet gracias a un Service Worker.

## Cómo ejecutar la aplicación
1. Abrir la carpeta del proyecto en VS Code
2. Instalar la extensión de Live Server para poder visualizar la página de forma comoda
3. Hacer clic derecho en el index.html y seleccionar Open with Live Server
4. La aplicación se abrirá en el navegador automáticamente

## Decisiones de diseño

### localStorage
Se usa para guardar las tareas de forma permanente. Las tareas se guardan como
un array de objetos JSON con la siguiente estructura:

```json
[
    {
        "id": 000,
        "texto": "abcde",
        "completada": false
    }
]
```

Se eligió esta estructura porque permite guardar toda la información necesaria
de cada tarea en un solo objeto, facilitando su recuperación y manipulación.
La clave usada es "tareas".

### sessionStorage
Se usa para guardar el estado del filtro "Mostrar solo tareas pendientes".
Se guarda un valor booleano (true/false) bajo la clave "filtroPendientes".
Se eligió sessionStorage porque el filtro es una preferencia temporal del usuario
que no tiene sentido mantener entre sesiones.

### IndexedDB
IndexedDB sería la tecnología ideal si la aplicación necesitara manejar datos más complejos, por ejemplo:

- Fecha de creación y modificación de cada tarea
- Prioridad (alta, media, baja)
- Notas adicionales por tarea
- Historial de cambios de cada tarea

**Ventajas de IndexedDB sobre localStorage y sessionStorage:**

1. **Capacidad**: localStorage tiene un límite de 5MB. IndexedDB puede almacenar
   cientos de MB de datos.
2. **Datos estructurados**: localStorage solo guarda texto. IndexedDB permite
   guardar objetos, arrays, archivos y blobs directamente.
3. **Consultas**: IndexedDB permite buscar y filtrar datos de forma eficiente
   mediante índices, sin tener que cargar todos los datos en memoria.
4. **Asincronía**: IndexedDB funciona de forma asíncrona, lo que significa que
   no bloquea la interfaz mientras lee o escribe datos.
5. **Transacciones**: IndexedDB agrupa operaciones en transacciones, garantizando
   que los datos siempre quedan en un estado consistente.

### Service Worker
Se ha implementado un Service Worker que cachea los archivos estáticos de la
aplicación (HTML, CSS, JS). Esto permite que la aplicación se cargue y funcione
correctamente aunque el usuario no tenga conexión a internet, sirviendo los
archivos desde la caché del navegador en lugar de la red.
Para ver esto, inspeccionaríamos la página con F12, seleccionaríamos la opción de
Service Worker y haríamos las pruebas necesarias.

## Repositorio
El código fuente está disponible en GitHub:
https://github.com/Mxincs/UD8_Cliente.git