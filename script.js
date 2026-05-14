// Join Now button interaction on homepage
const joinBtn = document.getElementById("joinBtn");
if (joinBtn) {
  joinBtn.addEventListener("click", () => {
    alert("Thank you for your interest in joining DoBu Martial Arts!");
  });
}

// Contact form validation
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      e.preventDefault();
      alert("All fields are required. Please fill them before submitting.");
    } else {
      alert("Your message has been sent successfully!");
    }
  });
}
