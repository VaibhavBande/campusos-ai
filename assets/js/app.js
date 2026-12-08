document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".hero-title");

  if (title) {
    title.addEventListener("click", () => {
      title.style.transform = "scale(1.05)";

      setTimeout(() => {
        title.style.transform = "";
      }, 300);
    });
  }
});
