// 4. Automatic Slideshow
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  if (slides.length === 0) return;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// 6. Progress Bar
let currentProgress = 75; // Initial progress percentage

function updateProgress(increment = 0) {
  currentProgress = Math.min(100, currentProgress + increment);
  const fill = document.getElementById("progress-fill");
  const label = document.getElementById("progress-label");

  if (fill && label) {
    fill.style.width = currentProgress + "%";
    label.textContent = currentProgress + "%";
  }
}

// 7. Collapsible Section
function setupCollapsibles() {
  const buttons = document.getElementsByClassName("collapsible-btn");

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      const content = this.nextElementSibling;
      if (!content) return;

      const isOpen = content.style.display === "block";
      content.style.display = isOpen ? "none" : "block";
    });
  }
}

// Form Feedback Handler
function handleSignup(event) {
  event.preventDefault();
  const nameInput = document.getElementById("name");
  const msg = document.getElementById("form-message");

  if (nameInput && msg) {
    msg.textContent = `Thanks for signing up, ${nameInput.value}!`;
    event.target.reset();
  }
}

// Initialize Interactive Features on Page Load
document.addEventListener("DOMContentLoaded", function () {
  showSlides();
  updateProgress(0);
  setupCollapsibles();
});