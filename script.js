/* ===========================
   1️⃣ SCROLL REVEAL ANIMATION
=========================== */

// Add class "reveal" to sections in HTML
// Example: <section class="reveal">

const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  const revealPoint = 120;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);



/* ===========================
   2️⃣ CONTACT FORM VALIDATION
=========================== */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector("input[name='name']");
    const email = this.querySelector("input[name='email']");
    const message = this.querySelector("textarea[name='message']");

    if (name.value.trim() === "" || email.value.trim() === "" || message.value.trim() === "") {
      showFormMessage("❌ Please fill all required fields", "error");
      return;
    }

    if (!validateEmail(email.value)) {
      showFormMessage("❌ Please enter a valid email address", "error");
      return;
    }

    showFormMessage("✅ Message sent successfully! I’ll contact you soon.", "success");
    this.reset();
  });
}

function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function showFormMessage(text, type) {
  let messageBox = document.querySelector(".form-message");

  if (!messageBox) {
    messageBox = document.createElement("div");
    messageBox.className = "form-message";
    contactForm.prepend(messageBox);
  }

  messageBox.textContent = text;
  messageBox.classList.remove("error", "success");
  messageBox.classList.add(type);

  setTimeout(() => {
    messageBox.style.opacity = "0";
    setTimeout(() => messageBox.remove(), 600);
  }, 4000);
}



/* ===========================
   5️⃣ BACK TO TOP BUTTON
=========================== */

const backToTop = document.createElement("button");
backToTop.innerHTML = "⬆";
backToTop.className = "back-to-top";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  localStorage.setItem("theme",
    document.body.classList.contains("light-mode") ? "light" : "dark"
  );
});

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
}
window.addEventListener("load", () => {
  document.getElementById("preloader").style.display = "none";
});