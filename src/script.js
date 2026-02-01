// script.js

// Selección del formulario
const formulario = document.getElementById("formulario");

// Evento de envío
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita que se recargue la página

  // Captura de valores
  const nombre = formulario.querySelector("input[type='text']").value;
  const correo = formulario.querySelector("input[type='email']").value;
  const comentario = formulario.querySelector("textarea").value;

  // Validación básica
  if (nombre.trim() === "" || correo.trim() === "" || comentario.trim() === "") {
    alert("Por favor, completa todos los campos.");
    return;
  }

  // Simulación de envío
  alert(`¡Gracias ${nombre}! Hemos recibido tu comentario.\nNos pondremos en contacto a través de ${correo}.`);

  // Limpieza del formulario
  formulario.reset();
});
