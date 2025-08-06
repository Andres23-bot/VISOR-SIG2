// Inicializar mapa centrado en una coordenada genérica
const mapa = L.map('mapa').setView([40.4168, -3.7038], 13);

// Capa base de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 19
}).addTo(mapa);

// Cargar el archivo GPX (debe estar en la misma carpeta)
const gpxRuta = 'ruta.gpx';  // Cambia esto por el nombre de tu archivo GPX

// Crear la capa GPX y agregarla al mapa
new L.GPX(gpxRuta, {
  async: true,
  marker_options: {
    startIconUrl: 'https://leafletjs.com/examples/custom-icons/marker-icon-green.png',
    endIconUrl: 'https://leafletjs.com/examples/custom-icons/marker-icon-red.png',
    shadowUrl: 'https://leafletjs.com/examples/custom-icons/marker-shadow.png'
  }
}).on('loaded', function(e) {
  mapa.fitBounds(e.target.getBounds());  // Ajusta zoom y centro para mostrar toda la ruta
}).addTo(mapa);
