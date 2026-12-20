// Mobile navigation toggle
const menuBtn = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
}

// Contact form validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = "Please fill in all required fields.";
      formStatus.className = "form-status error";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.className = "form-status error";
      return;
    }

    formStatus.textContent = "Thank you, " + name + "! Your message has been received.";
    formStatus.className = "form-status success";
    contactForm.reset();
  });
}

// Image zoom (lightbox) modal
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const closeImageModal = document.getElementById("closeImageModal");
const zoomableImages = document.querySelectorAll(".zoomable-img");

if (imageModal && modalImage && modalCaption && closeImageModal) {
  zoomableImages.forEach(function (img) {
    img.addEventListener("click", function () {
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modalCaption.textContent = img.alt;
      imageModal.classList.add("open");
    });
  });

  closeImageModal.addEventListener("click", function () {
    imageModal.classList.remove("open");
  });

  imageModal.addEventListener("click", function (event) {
    if (event.target === imageModal) {
      imageModal.classList.remove("open");
    }
  });
}

// Booking modal for Now Showing movies
const bookingModal = document.getElementById("bookingModal");
const closeBookingModal = document.getElementById("closeBookingModal");
const bookingMovieInfo = document.getElementById("bookingMovieInfo");
const bookingForm = document.getElementById("bookingForm");
const bookingStatus = document.getElementById("bookingStatus");
const bookButtons = document.querySelectorAll(".book-btn");
let selectedMovie = "";

if (bookingModal && closeBookingModal && bookingMovieInfo && bookingForm && bookingStatus) {
  bookButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectedMovie = btn.getAttribute("data-movie");
      const showTimes = btn.getAttribute("data-times");
      bookingMovieInfo.textContent = selectedMovie + " — Showtimes: " + showTimes;
      bookingStatus.textContent = "";
      bookingStatus.className = "form-status";
      bookingForm.reset();
      bookingModal.classList.add("open");
    });
  });

  closeBookingModal.addEventListener("click", function () {
    bookingModal.classList.remove("open");
  });

  bookingModal.addEventListener("click", function (event) {
    if (event.target === bookingModal) {
      bookingModal.classList.remove("open");
    }
  });

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const customerName = document.getElementById("customerName").value.trim();
    const ticketCount = document.getElementById("ticketCount").value;

    if (!customerName || ticketCount < 1) {
      bookingStatus.textContent = "Please enter your name and ticket count.";
      bookingStatus.className = "form-status error";
      return;
    }

    bookingStatus.textContent =
      "Booking confirmed for " + customerName + " (" + ticketCount + " ticket(s)) — " + selectedMovie + ".";
    bookingStatus.className = "form-status success";
  });
}

// Close modals with Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    if (imageModal) imageModal.classList.remove("open");
    if (bookingModal) bookingModal.classList.remove("open");
  }
});
