const accElm = document.querySelectorAll(".accordion");
let i;

for (i = 0; i < accElm.length; i++) {
  accElm[i].addEventListener("click", function () {
    this.classList.toggle("active");
    let slideELm = this.nextElementSibling;
    if (slideELm.style.display === "block") {
      slideELm.style.display = "none";
    } else {
      slideELm.style.display = "block";
    }
  });
}
