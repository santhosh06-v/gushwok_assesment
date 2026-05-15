let images = [
  "image/banner.png",
  "image/banner.png",
  "image/banner.png",
  "image/banner.png"
];

let current = 0;

function changeImg(index) {
  current = index;
  document.getElementById("mainImg").src = images[current];
}

function nextImg() {
  current = (current + 1) % images.length;
  changeImg(current);
}

function prevImg() {
  current = (current - 1 + images.length) % images.length;
  changeImg(current);


}

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    // Close all other items
    faqItems.forEach(faq => {
      if (faq !== item) {
        faq.classList.remove("active");
        faq.querySelector("span").innerHTML = "⌄";
      }
    });

    // Toggle current item
    item.classList.toggle("active");

    // Change arrow
    const arrow = item.querySelector("span");

    if (item.classList.contains("active")) {
      arrow.innerHTML = "⌃";
    } else {
      arrow.innerHTML = "⌄";
    }

  });

});
const slider = document.getElementById("slider");

function slideLeft() {
  slider.scrollBy({
    left: -300,
    behavior: "smooth"
  });
}

function slideRight() {
  slider.scrollBy({
    left: 300,
    behavior: "smooth"
  });
}

let currentStep = 0;

const data = [
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  },
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  },
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  },
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  },
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  },
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  },
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  },
  {
    title: "High-Grade Raw Material Selection",
    desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.",
    points: ["PE100 grade material", "Optimal molecular weight distribution"],
    img: "img1.jpg",
    name: "Raw Material"
  }
];

function showStep(index) {
  currentStep = index;

  document.getElementById("stepTitle").innerText = data[index].title;
  document.getElementById("stepDesc").innerText = data[index].desc;
  document.getElementById("stepImg").src = data[index].img;
  document.getElementById("stepBadge").innerText = `Step ${index+1}/8: ${data[index].name}`;

  let ul = document.getElementById("stepPoints");
  ul.innerHTML = "";
  data[index].points.forEach(p => {
    let li = document.createElement("li");
    li.innerText = p;
    ul.appendChild(li);
  });

  document.querySelectorAll(".step").forEach(btn => btn.classList.remove("active"));
  document.querySelectorAll(".step")[index]?.classList.add("active");
}

function nextStep() {
  currentStep = (currentStep + 1) % data.length;
  showStep(currentStep);
}

function prevStep() {
  currentStep = (currentStep - 1 + data.length) % data.length;
  showStep(currentStep);
}

const testiSlider = document.getElementById("testiSlider");

function testiLeft() {
  testiSlider.scrollBy({
    left: -320,
    behavior: "smooth"
  });
}

function testiRight() {
  testiSlider.scrollBy({
    left: 320,
    behavior: "smooth"
  });
}

const popupOverlay = document.getElementById("popupOverlay");

const openPopupBtn = document.querySelector(".download-btn button");

const closePopup = document.getElementById("closePopup");

/* OPEN */
openPopupBtn.addEventListener("click", () => {
  popupOverlay.classList.add("active");
});

/* CLOSE */
closePopup.addEventListener("click", () => {
  popupOverlay.classList.remove("active");
});

/* CLOSE OUTSIDE */
popupOverlay.addEventListener("click", (e) => {

  if (e.target === popupOverlay) {
    popupOverlay.classList.remove("active");
  }

});
const quotePopupOverlay = document.getElementById("quotePopupOverlay");

const openQuotePopupBtn = document.querySelector(".features-btn button");

const closeQuotePopup = document.getElementById("closeQuotePopup");

/* OPEN */
openQuotePopupBtn.addEventListener("click", () => {

  quotePopupOverlay.classList.add("active");

});

/* CLOSE */
closeQuotePopup.addEventListener("click", () => {

  quotePopupOverlay.classList.remove("active");

});

/* CLOSE OUTSIDE */
quotePopupOverlay.addEventListener("click", (e) => {

  if (e.target === quotePopupOverlay) {

    quotePopupOverlay.classList.remove("active");

  }

});