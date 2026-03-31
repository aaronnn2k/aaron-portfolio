document.addEventListener("DOMContentLoaded", () => {
  const navbarToggler = document.querySelector(".navbar-toggler");
  const navbarCollapse = document.querySelector("#mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  // 1. Handle Burger Menu Toggle
  navbarToggler.addEventListener("click", () => {
    navbarCollapse.classList.toggle("show"); // Bootstrap class 'show' works with your CSS
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((item) => item.classList.remove("active"));

      this.classList.add("active");

      if (navbarCollapse.classList.contains("show")) {
        navbarCollapse.classList.remove("show");
      }
    });
  });
});

const openModal = document.getElementById("openModal");
const techModal = document.getElementById("techStackModal");
const closeModal = document.querySelector(".btn-close");

if (openModal && techModal) {
  openModal.addEventListener("click", (e) => {
    e.preventDefault();
    techModal.style.display = "flex";
    techModal.classList.add("show");
    document.body.style.overflow = "hidden";
  });

  const hideModal = () => {
    techModal.style.display = "none";
    techModal.classList.remove("show");
    document.body.style.overflow = "auto";
  };

  closeModal.addEventListener("click", hideModal);

  window.addEventListener("click", (e) => {
    if (e.target === techModal) hideModal();
  });
}
