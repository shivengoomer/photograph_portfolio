const albums = {
    space: [
        { src: "space/photo1.jpg", alt: "Space 1" },
        { src: "space/photo2.jpg", alt: "Space 2" },
        { src: "space/photo3.jpg", alt: "Space 3" },
        { src: "space/photo4.jpg", alt: "Space 4" },
        { src: "space/photo5.jpg", alt: "Space 5" },
        { src: "space/photo6.jpg", alt: "Space 6" },
        { src: "space/photo7.jpg", alt: "Space 7" },
        { src: "space/photo8.jpg", alt: "Space 8" },
        { src: "space/photo9.jpg", alt: "Space 9" },
        { src: "space/photo10.jpg", alt: "Space 10" },
        { src: "space/photo11.jpg", alt: "Space 11" }
    ],
    wildlife: [
        { src: "wildlife/photo1.jpg", alt: "Wildlife 1" },
        { src: "wildlife/photo2.jpg", alt: "Wildlife 2" },
        { src: "wildlife/photo3.jpg", alt: "Wildlife 3" },
        { src: "wildlife/photo4.jpg", alt: "Wildlife 4" },
        { src: "wildlife/photo5.jpg", alt: "Wildlife 5" },
        { src: "wildlife/photo6.jpg", alt: "Wildlife 6" },
        { src: "wildlife/photo7.jpg", alt: "Wildlife 7" },
        { src: "wildlife/photo8.jpg", alt: "Wildlife 8" },
        { src: "wildlife/photo9.jpg", alt: "Wildlife 9" },
        { src: "wildlife/photo10.jpg", alt: "Wildlife 10" },
        { src: "wildlife/photo11.jpg", alt: "Wildlife 11" },
        { src: "wildlife/photo12.jpg", alt: "Wildlife 12" },
        { src: "wildlife/photo13.jpg", alt: "Wildlife 13" },
        { src: "wildlife/photo14.jpg", alt: "Wildlife 14" },
        { src: "wildlife/photo15.jpg", alt: "Wildlife 15" }
    ],
    aquatic: [
        { src: "aquatic/photo1.jpg", alt: "Aquatic 1" },
        { src: "aquatic/photo2.jpg", alt: "Aquatic 2" },
        { src: "aquatic/photo3.jpg", alt: "Aquatic 3" },
        { src: "aquatic/photo4.jpg", alt: "Aquatic 4" },
        { src: "aquatic/photo5.jpg", alt: "Aquatic 5" },
        { src: "aquatic/photo6.jpg", alt: "Aquatic 6" },
        { src: "aquatic/photo7.jpg", alt: "Aquatic 7" },
        { src: "aquatic/photo8.jpg", alt: "Aquatic 8" }
    ]
};

let currentAlbum = "space";
let slideIndex = 1;

function openModal(album, n) {
  currentAlbum = album;
  slideIndex = n;
  renderModal(album);
  document.getElementById("myModal").style.display = "flex";
  showSlides(slideIndex);
}

function closeModal() {
  document.getElementById("myModal").style.display = "none";
}

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function renderModal(album) {
  const slidesContainer = document.getElementById("modalSlidesContainer");
  const thumbnailsContainer = document.getElementById("modalThumbnails");
  slidesContainer.innerHTML = "";
  thumbnailsContainer.innerHTML = "";
  albums[album].forEach((img, idx) => {
    slidesContainer.innerHTML += `
      <div class="mySlides">
        <div class="numbertext">${idx + 1} / ${albums[album].length}</div>
        <img src="${img.src}" class="modal-main-img" alt="${img.alt}">
      </div>
    `;
    thumbnailsContainer.innerHTML += `
      <img class="demo" src="${img.src}" onclick="currentSlide(${idx + 1})" alt="${img.alt}">
    `;
  });
}

function showSlides(n) {
  const slides = document.getElementsByClassName("mySlides");
  const dots = document.getElementsByClassName("demo");
  const captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
  captionText.innerHTML = dots[slideIndex-1].alt;
}

document.addEventListener('keydown', function(e) {
  if (e.key === "Escape") closeModal();
});
