let mensajes = [];
let fotosDisponibles = [];
let audiosDisponibles = [];

// Cargar mensajes
fetch("mensajes.txt")
  .then(r => r.text())
  .then(text => {
    mensajes = text.split("\n").filter(line => line.trim() !== "");
    cargarArchivos();
  })
  .catch(() => document.getElementById("message").textContent = "Error al cargar mensajes 😢");

// Detectar archivos existentes
async function cargarArchivos() {
  const max = 100; // máximo posible
  for (let i = 1; i <= max; i++) {
    try {
      const foto = await fetch(`fotos/${i}.jpg`);
      if (foto.ok) fotosDisponibles.push(i);
      const audio = await fetch(`audio/${i}.mp3`);
      if (audio.ok) audiosDisponibles.push(i);
    } catch(e) {}
  }
  mostrarAleatorio();
}

function mostrarAleatorio() {
  if (fotosDisponibles.length === 0 || audiosDisponibles.length === 0) {
    document.getElementById("message").textContent = "No se encontraron fotos o audios 😢";
    return;
  }

  const mensaje = mensajes[Math.floor(Math.random() * mensajes.length)];
  const numFoto = fotosDisponibles[Math.floor(Math.random() * fotosDisponibles.length)];
  const numAudio = audiosDisponibles[Math.floor(Math.random() * audiosDisponibles.length)];

  document.getElementById("message").textContent = mensaje;
  document.getElementById("photo").src = `fotos/${numFoto}.jpg`;
  document.getElementById("song").src = `audio/${numAudio}.mp3`;
}

// Botón para mostrar otro mensaje
document.getElementById("nuevo").addEventListener("click", mostrarAleatorio);