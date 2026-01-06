function toggleTheme() {
  document.body.classList.toggle("light-mode");
}

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "none";
});

const hour = new Date().getHours();
let greeting = "Selamat Datang";

if (hour >= 5 && hour < 12) greeting = "Selamat Pagi";
else if (hour >= 12 && hour < 15) greeting = "Selamat Siang";
else if (hour >= 15 && hour < 18) greeting = "Selamat Sore";
else greeting = "Selamat Malam";

const greetEl = document.getElementById("greeting");
if (greetEl) greetEl.innerText = greeting;


