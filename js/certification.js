document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const closeBtn = document.querySelector(".close");

  // Open modal
  document.querySelectorAll(".cert-link").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const imageSrc = link.getAttribute("data-image");
      if (imageSrc) {
        modal.style.display = "block";
        modalImg.src = imageSrc;
      }
    });
  });

  // Close modal
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    modalImg.src = "";
  });

  // Close modal on background click
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      modalImg.src = "";
    }
  });
});
