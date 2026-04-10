// Obtenemos referencias a los elementos del DOM que vamos a necesitar y los guardamos en variables
const inputTarea = document.getElementById('input-tarea');
const btnAñadir = document.getElementById('btn-añadir');
const listaTareas = document.getElementById('lista-tareas');
const filtroPendientes = document.getElementById('filtro-pendientes');

// Clave con la que guardaremos las tareas en localStorage
const CLAVE_TAREAS = 'tareas';

// Clave con la que guardaremos el filtro en sessionStorage
const CLAVE_FILTRO = 'filtroPendientes';

// Array donde guardaremos todas las tareas en memoria
let tareas = [];



// Guarda el array de tareas en localStorage como texto JSON
function guardarTareas() {
    localStorage.setItem(CLAVE_TAREAS, JSON.stringify(tareas));
}

// Recupera las tareas de localStorage y las devuelve como array
function cargarTareasLocalStorage() {

    const tareasGuardadas = localStorage.getItem(CLAVE_TAREAS);

    // Si no hay nada guardado devolvemos un array vacío
    if (tareasGuardadas === null) return [];

    // Convertimos el texto JSON de vuelta a array de objetos
    return JSON.parse(tareasGuardadas);
}



// Guarda el estado del filtro en sessionStorage
function guardarFiltro(activo) {
    sessionStorage.setItem(CLAVE_FILTRO, JSON.stringify(activo));
}



// Recupera el estado del filtro de sessionStorage
function cargarFiltroSessionStorage() {
    const filtroGuardado = sessionStorage.getItem(CLAVE_FILTRO);

    // Si no hay nada guardado el filtro está inactivo por defecto
    if (filtroGuardado === null) return false;

    return JSON.parse(filtroGuardado);
}



// Función que muestra las tareas en el DOM según el estado del filtro
function mostrarTareas() {

    // Limpiamos la lista antes de volver a pintarla
    listaTareas.innerHTML = '';

    // Comprobamos si el filtro está activo
    const filtroActivo = filtroPendientes.checked;

    // Si el filtro está activo mostramos solo las tareas no completadas
    const tareasAMostrar = filtroActivo
        ? tareas.filter(function(tarea) { return !tarea.completada; })
        : tareas;

    // Si no hay tareas que mostrar mostramos un mensaje
    if (tareasAMostrar.length === 0) {
        const mensaje = document.createElement('p');
        mensaje.textContent = 'No hay tareas que mostrar.';
        listaTareas.appendChild(mensaje);
        return;
    }

    // Recorremos las tareas y creamos un elemento por cada una
    tareasAMostrar.forEach(function(tarea) {

        // Creamos el elemento <li>
        const elementoTarea = document.createElement('li');
        elementoTarea.classList.add('tarea');
        if (tarea.completada) elementoTarea.classList.add('completada');

        // Creamos el span con el texto
        const spanTexto = document.createElement('span');
        spanTexto.textContent = tarea.texto;

        // Creamos el contenedor de botones
        const contenedorBotones = document.createElement('div');
        contenedorBotones.classList.add('botones-tarea');

        // Creamos el botón de competar
        const btnCompletar = document.createElement('button');
        btnCompletar.textContent = tarea.completada ? 'Deshacer' : 'Completar';
        btnCompletar.classList.add('btn-completar');
        btnCompletar.addEventListener('click', function() {
        completarTarea(tarea.id);
        });

        // Creamos el botón de eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.classList.add('btn-eliminar');
        btnEliminar.addEventListener('click', function() {
        eliminarTarea(tarea.id);
        });

        contenedorBotones.appendChild(btnCompletar);
        contenedorBotones.appendChild(btnEliminar);
        elementoTarea.appendChild(spanTexto);
        elementoTarea.appendChild(contenedorBotones);
        listaTareas.appendChild(elementoTarea);
    });
}



// Función que añade una nueva tarea al array y al DOM
function añadirTarea() {

    // Leemos el texto del input
    const textoTarea = inputTarea.value.trim();

    // Si el input está vacío no hacemos nada
    if (textoTarea === '') return;

    // Creamos el objeto que representa la tarea
    const nuevaTarea = {
        id: Date.now(),
        texto: textoTarea,
        completada: false
    };

    // Añadimos la tarea al array
    tareas.push(nuevaTarea);

    // Guardamos el array actualizado en localStorage
    guardarTareas();

    // Actualizamos el DOM
    mostrarTareas();

    // Limpiamos el input
    inputTarea.value = '';
}



// Función que marca o desmarca una tarea como completada
function completarTarea(id) {

    // Buscamos la tarea en el array por su id
    const tarea = tareas.find(function(t) { return t.id === id; });

    // Cambiamos su estado
    tarea.completada = !tarea.completada;

    // Guardamos y actualizamos el DOM
    guardarTareas();
    mostrarTareas();
}



// Función que elimina una tarea del array y del DOM
function eliminarTarea(id) {

    // Filtramos el array eliminando la tarea con ese id
    tareas = tareas.filter(function(t) { return t.id !== id; });

    // Guardamos y actualizamos el DOM
    guardarTareas();
    mostrarTareas();
}



// Evento del botón añadir
btnAñadir.addEventListener('click', añadirTarea);



// Evento del filtro de sesión
filtroPendientes.addEventListener('change', function() {
    guardarFiltro(filtroPendientes.checked);
    mostrarTareas();
});

// Función que inicializa la aplicación al cargar la página
function inicializar() {

    // Cargamos las tareas guardadas en localStorage
    tareas = cargarTareasLocalStorage();

    // Recuperamos el estado del filtro de sessionStorage
    const filtroGuardado = cargarFiltroSessionStorage();

    // Aplicamos el estado del filtro al checkbox
    filtroPendientes.checked = filtroGuardado;

    // Mostramos las tareas
    mostrarTareas();
}



// Llamamos a inicializar cuando la página termina de cargarse
document.addEventListener('DOMContentLoaded', inicializar);



// Registramos el Service Worker si el navegador lo soporta
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
        .then(function(registro) {
            console.log('Service Worker registrado correctamente:', registro);
        })
        .catch(function(error) {
            console.log('Error al registrar el Service Worker:', error);
        });
    });
}