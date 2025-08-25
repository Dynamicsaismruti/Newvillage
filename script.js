// Theme Toggle (Moon / Sun Effect)
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    toggleBtn.textContent = "☀️"; // Sun
  } else {
    toggleBtn.textContent = "🌙"; // Moon
  }
});

// Smooth Scroll for nav links
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const targetId = e.target.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth"
      });
    }
  });
});

// Back to Top Button
const backToTop = document.createElement("button");
backToTop.innerText = "⬆ Top";
backToTop.id = "back-to-top";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Image Zoom Popup
const galleryImgs = document.querySelectorAll(".gallery img, .place img");
const popup = document.createElement("div");
popup.id = "img-popup";
popup.innerHTML = `<span id="close-popup">&times;</span><img id="popup-img" src="" alt="">`;
document.body.appendChild(popup);

galleryImgs.forEach(img => {
  img.addEventListener("click", () => {
    document.getElementById("popup-img").src = img.src;
    popup.style.display = "flex";
  });
});

document.getElementById("close-popup").addEventListener("click", () => {
  popup.style.display = "none";
});
