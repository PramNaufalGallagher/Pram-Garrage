// Toggle class active
const navbarMenu = document.querySelector(".nav-menu");
// Ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarMenu.classList.toggle("active");
};

// Klik diluar side bar untuk menghilangkan nav
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  // Ganti navbarNav menjadi navbarMenu
  if (!hamburger.contains(e.target) && !navbarMenu.contains(e.target)) {
    navbarMenu.classList.remove("active");
  }
}); 

document.addEventListener("DOMContentLoaded", function () {
  // 1. Ambil nama file dari URL saat ini (misal: 'bobber.html')
  const currentPath = window.location.pathname.split("/").pop();

  // 2. Ambil semua elemen link di dalam menu kategori
  const navLinks = document.querySelectorAll(".category-nav .nav-link");

  navLinks.forEach((link) => {
    // Ambil nama file dari atribut href masing-masing link
    const linkPath = link.getAttribute("href");

    // 3. Jika nama file URL cocok dengan href, tambahkan class 'active'
    if (currentPath === linkPath) {
      link.classList.add("active");
    } else {
      // Pastikan halaman lain tidak sengaja membawa class active
      link.classList.remove("active");
    }
  });
});
