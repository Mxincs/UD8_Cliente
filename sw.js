// Nombre de la caché, si cambiamos los archivos cambiamos este nombre
const NOMBRE_CACHE = 'tareas-cache-v1';

// Archivos que queremos guardar en la caché
const ARCHIVOS_A_CACHEAR = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js'
];

// Evento de instalación: se ejecuta cuando el Service Worker se instala
self.addEventListener('install', function(evento) {
    evento.waitUntil(
        caches.open(NOMBRE_CACHE).then(function(cache) {
        return cache.addAll(ARCHIVOS_A_CACHEAR);
        })
    );
});

// Evento de activación: limpia cachés antiguas si las hubiera
self.addEventListener('activate', function(evento) {
    evento.waitUntil(
        caches.keys().then(function(nombresCaches) {
        return Promise.all(
            nombresCaches
            .filter(function(nombre) { return nombre !== NOMBRE_CACHE; })
            .map(function(nombre) { return caches.delete(nombre); })
        );
        })
    );
});

// Evento fetch: intercepta las peticiones y las sirve desde la caché
self.addEventListener('fetch', function(evento) {
    evento.respondWith(
        caches.match(evento.request).then(function(respuestaCache) {

        // Si el archivo está en caché lo devolvemos directamente
        if (respuestaCache) return respuestaCache;

        // Si no está en caché lo pedimos a la red
        return fetch(evento.request);
        })
    );
});