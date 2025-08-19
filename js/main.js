// Navbar toggle
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Dark Mode toggle
const darkToggle = document.getElementById("dark-toggle");

darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // icon almashtirish (quyosh 🌞 / oy 🌙)
  if (document.body.classList.contains("dark-mode")) {
    darkToggle.textContent = "🌞";
  } else {
    darkToggle.textContent = "🌙";
  }
});
