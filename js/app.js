document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#booking-form");
  const emailInput = document.querySelector("#email");
  const emailError = document.querySelector("#email-error");
  const roomSelect = document.querySelector("#room");
  const dateInput = document.querySelector("#date");
  const timeSelect = document.querySelector("#time");
  const statusBox = document.querySelector("#booking-status");
  const resetBtn = document.querySelector("#reset-btn");

  // Prevención de errores (Heurística #5): bloquear fechas pasadas
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
  dateInput.value = today;

  // Validación accesible de correo (Heurística #9 + WCAG)
  function validateEmail() {
    const value = emailInput.value.trim();
    const isValid = value !== "" && emailInput.checkValidity();

    emailInput.setAttribute("aria-invalid", String(!isValid));
    emailError.textContent = isValid
      ? ""
      : "Ingresa un correo válido (ejemplo: usuario@upc.edu.pe).";
    return isValid;
  }

  emailInput.addEventListener("blur", validateEmail);

  // Manejo de envío y visibilidad del estado del sistema (Heurística #1)
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusBox.classList.remove("visible");

    const isEmailValid = validateEmail();
    const isRoomSelected = roomSelect.value !== "";

    if (!isRoomSelected) {
      roomSelect.focus();
      statusBox.textContent = "Por favor, selecciona un espacio antes de confirmar.";
      statusBox.style.backgroundColor = "#fee2e2";
      statusBox.style.color = "#b91c1c";
      statusBox.classList.add("visible");
      return;
    }

    if (!isEmailValid) {
      emailInput.focus();
      return;
    }

    // Confirmación clara con resumen de datos (Heurística #6: Reconocer antes que recordar)
    statusBox.style.backgroundColor = "#dcfce7";
    statusBox.style.color = "#166534";
    statusBox.textContent = `Reserva simulada confirmada: ${roomSelect.value} el ${dateInput.value} a las ${timeSelect.value}. Se envió copia a ${emailInput.value}.`;
    statusBox.classList.add("visible");
  });

  // Control y libertad del usuario (Heurística #3): limpiar formulario y estados
  resetBtn.addEventListener("click", () => {
    emailInput.setAttribute("aria-invalid", "false");
    emailError.textContent = "";
    statusBox.classList.remove("visible");
    statusBox.textContent = "";
  });
});