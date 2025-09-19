// Esperamos a que el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que se envíe sin validar

    // Campos
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const mensaje = document.getElementById("mensaje");

    let valido = true;
    let errores = [];

    // Validación nombre
    if (nombre.value.trim() === "") {
      valido = false;
      errores.push("El nombre es obligatorio.");
    }

    // Validación email con expresión regular
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      valido = false;
      errores.push("Introduce un correo electrónico válido.");
    }

    // Validación mensaje
    if (mensaje.value.trim().length < 10) {
      valido = false;
      errores.push("El mensaje debe tener al menos 10 caracteres.");
    }

    // Mostrar resultados
    const feedback = document.getElementById("form-feedback");
    if (!feedback) {
      const newFeedback = document.createElement("div");
      newFeedback.id = "form-feedback";
      form.appendChild(newFeedback);
    }

    const feedbackBox = document.getElementById("form-feedback");
    feedbackBox.innerHTML = "";

    if (valido) {
      feedbackBox.textContent = "¡Formulario enviado con éxito!";
      feedbackBox.style.color = "limegreen";
      form.reset(); // Limpiar el formulario
    } else {
      feedbackBox.innerHTML = errores.map(err => `<p>${err}</p>`).join("");
      feedbackBox.style.color = "red";
    }
  });
});
