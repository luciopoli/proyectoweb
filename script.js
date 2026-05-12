function mensajeBienvenida() {
  alert("Bienvenido a Destinos del Mundo. ¡Elegí tu próximo viaje!");
}

function verInfo(destino) {
  alert("elgiste ver informacion acerca de: " + destino);
}

function calcularReserva(event) {
  event.preventDefault();

  let nombre = document.getElementById("nombre").value;
  let destino = document.getElementById("destino").value;
  let personas = document.getElementById("personas").value;

  let total = destino * personas;

  document.getElementById("resultado").innerHTML =
    " HOLA:" + nombre + ",el total de tu viaje es: USD " + total;
}