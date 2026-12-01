document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("open-book-btn");
  const coverCard = document.getElementById("cover-card");

  openBtn.addEventListener("click", () => {

    // Prevent clicking multiple times
    openBtn.disabled = true;

    // Rotate the book cover open
    coverCard.classList.add("opening");

    // Navigate after the animation finishes
    setTimeout(() => {
      window.location.href = "navigationPage/";
    }, 1100);

  });
});