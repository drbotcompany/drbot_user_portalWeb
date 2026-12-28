// Constantes para colocar mensaje y escuchar el botón de inicio de sesión
const loginForm = document.querySelector("#auth-form");
const loginMessage = document.querySelector("#auth-error");

// Función para hacer mock del inicio de sesión.
loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  loginMessage.textContent = "Vista de demostración: el inicio de sesión no está conectado.";
  loginMessage.hidden = false;
});
