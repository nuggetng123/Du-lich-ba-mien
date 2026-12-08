const backToTopBtn = document.getElementById("backToTop");

// Hiện nút khi cuộn xuống quá 300px
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
});

// Cuộn mượt lên đầu trang khi bấm nút
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});