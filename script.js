const images = [
  "images/moon01.png",
  "images/moon02.png",
  "images/moon03.png",
  "images/moon04.png",
  "images/moon05.png",
];

let currentIndex = 0;
const carouselImage = document.getElementById("carouselImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function showImage(index) {
  currentIndex = (index + images.length) % images.length;
  carouselImage.src = images[currentIndex];
}

prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
nextBtn.addEventListener("click", () => showImage(currentIndex + 1));
