  // Función para ajustar dinámicamente el tamaño del modal
function adjustModalSize(modal) {
  modal.style.width = `${window.innerWidth}px`;
  modal.style.height = `${window.innerHeight}px`;
}

// Funcion para abrir el modal
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.showModal();
}

// Funcion para cerrar el modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.close();
}
  