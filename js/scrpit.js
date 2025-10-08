document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // Change icon
    const icon = hamburger.querySelector("i");
    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // Stop normal submission

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
    }

    // Email check (simple regex)
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    return;
    }

    // Success simulation
    alert("✅ Message sent successfully!");
    form.reset();
});
});


const messageBox = document.getElementById('message')
const charCount = document.getElementById('charCount')

messageBox.addEventListener('input', () => {
    charCount.textContent = `${messageBox.ariaValueMax.length }` / 200;
})