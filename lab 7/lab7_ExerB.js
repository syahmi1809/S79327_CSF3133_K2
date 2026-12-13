// Select all tracked form fields and progress UI elements
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress");
const progressMessage = document.getElementById("progress-message");
const form = document.getElementById("membership-form");

// Function to calculate and update form completion progress
function updateProgress() {
  let filledCount = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // Each of the 4 fields accounts for 25%
  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressMessage.textContent = "Ready to submit!";
  } else {
    progressMessage.textContent = "";
  }
}

// Attach input and change listeners to every required field
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Handle form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for joining KampusFit Club!");
  form.reset();
  updateProgress();
});