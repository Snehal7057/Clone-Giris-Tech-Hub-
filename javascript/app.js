const wrapper = document.querySelector(".image-wrapper-1000x1900");
const links = document.querySelectorAll("#highlight");

wrapper.addEventListener("mouseenter", () => {
  let index = 0;

  function showNext() {
    if (index < links.length) {
      links[index].classList.add("show");
      index++;
      setTimeout(showNext, 1000);
    }
  }

  showNext();
});

wrapper.addEventListener("mouseleave", () => {
  links.forEach((link) => link.classList.remove("show")); //
});
const cards = document.querySelectorAll(".card");
let index = 0;

function showNextCard() {
  cards.forEach((card) => card.classList.remove("active"));
  cards[index].classList.add("active");

  index = (index + 1) % cards.length;
}

setInterval(showNextCard, 3000);
showNextCard();

document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".card-carousel");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  const scrollCarousel = (direction) => {
    const cardWidth = carousel.querySelector(".service-card").offsetWidth;
    const gap = 20;

    let scrollDistance = cardWidth + gap;

    if (direction === "next") {
      carousel.scrollLeft += scrollDistance;
    } else {
      carousel.scrollLeft -= scrollDistance;
    }

    setTimeout(updateButtonVisibility, 300);
  };

  prevBtn.addEventListener("click", () => {
    scrollCarousel("prev");
  });

  nextBtn.addEventListener("click", () => {
    scrollCarousel("next");
  });

  const updateButtonVisibility = () => {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    prevBtn.style.display = carousel.scrollLeft <= 5 ? "none" : "block";

    nextBtn.style.display =
      carousel.scrollLeft >= maxScroll - 5 ? "none" : "block";
  };

  updateButtonVisibility();
  carousel.addEventListener("scroll", updateButtonVisibility);
});
