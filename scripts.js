document.addEventListener("DOMContentLoaded", () => {
  const scrollButtons = document.querySelectorAll("[data-scroll-target]");

  scrollButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetSelector = btn.getAttribute("data-scroll-target");
      const target = document.querySelector(targetSelector);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Modales de proyectos
  const modalTriggers = document.querySelectorAll("[data-modal-target]");
  const body = document.body;

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("is-open");
    body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    body.style.overflow = "";
  }

  modalTriggers.forEach((card) => {
    const targetSelector = card.getAttribute("data-modal-target");
    const modal = document.querySelector(targetSelector);
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      openModal(modal);
    });
  });

  document.addEventListener("click", (event) => {
    const closeTrigger = event.target.closest("[data-modal-close]");
    if (!closeTrigger) return;

    const modal = closeTrigger.closest(".modal");
    closeModal(modal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openModalEl = document.querySelector(".modal.is-open");
    if (openModalEl) {
      closeModal(openModalEl);
    }
  });
});