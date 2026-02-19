// Lucide Icons
lucide.createIcons();

// Mobile Navbar Toggle
const hamburger = document.getElementById("hamburger");
const nav = document.querySelector(".nav");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    nav.classList.toggle("show");
  });
}

// Active Link Highlight (Auto based on page)
const links = document.querySelectorAll(".nav-link");
links.forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

// Certificate Modal
const imgModal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

function openImage(src) {
  if (!imgModal || !modalImg) return;
  modalImg.src = src;
  imgModal.classList.add("show");
}

if (closeModal && imgModal) {
  closeModal.addEventListener("click", () => imgModal.classList.remove("show"));
  imgModal.addEventListener("click", (e) => {
    if (e.target === imgModal) imgModal.classList.remove("show");
  });
}

// Contact Form Validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMsg = document.getElementById("successMsg");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMsg.textContent = "";

    let valid = true;

    if (name.value.trim().length < 3) {
      nameError.textContent = "Name must be at least 3 characters.";
      valid = false;
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
      emailError.textContent = "Enter a valid email address.";
      valid = false;
    }

    if (message.value.trim().length < 10) {
      messageError.textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      successMsg.textContent = "✅ Message sent successfully! (Demo only)";
      contactForm.reset();
    }
  });
}
