const loginForm = document.querySelector("#auth-form");
const loginMessage = document.querySelector("#auth-error");

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  loginMessage.textContent = "Vista de demostración: el inicio de sesión no está conectado.";
  loginMessage.hidden = false;
});
