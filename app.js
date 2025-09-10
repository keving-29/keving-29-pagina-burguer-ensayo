const form = document.getElementById("form-reserva");
const mensaje = document.getElementById("mensaje-confirmacion");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = new FormData(form);
  const response = await fetch(form.action, {
    method: form.method,
    body: data,
    headers: { 'Accept': 'application/json' }
  });

  if (response.ok) {
    mensaje.textContent = "✅ ¡Tu reserva fue enviada con éxito! Te contactaremos pronto.";
    mensaje.style.display = "block";
    form.reset();
  } else {
    mensaje.textContent = "❌ Hubo un error al enviar la reserva. Intenta de nuevo.";
    mensaje.style.display = "block";
  }
});