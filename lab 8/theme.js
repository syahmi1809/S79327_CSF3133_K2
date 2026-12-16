document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep footer copyright year up to date
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Collapse mobile navbar menu after tapping a nav link
  const navCollapseEl = document.getElementById("resortNavbarContent");
  document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  // 3. Pre-select room type in enquiry form when a room "Book" button is clicked
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 4. Pre-fill promo code when claiming Today's Offer from modal
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const specialRequestInput = document.getElementById("specialRequest");
  if (claimOfferBtn && specialRequestInput) {
    claimOfferBtn.addEventListener("click", () => {
      if (!specialRequestInput.value.includes("PERMAI15")) {
        specialRequestInput.value = specialRequestInput.value
          ? `${specialRequestInput.value} (Promo: PERMAI15)`
          : "Promo code: PERMAI15";
      }
    });
  }

  // 5. Bootstrap form validation and confirmation alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("enquirySuccessAlert");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        if (successAlert) {
          successAlert.classList.remove("d-none");
          successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      } else {
        bookingForm.classList.add("was-validated");
      }
    });
  }
});