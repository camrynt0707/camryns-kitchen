const menuButton = document.querySelector(".menu-bars");
const navList = document.querySelector(".nav-list");

menuButton.addEventListener("click", function() {
    menuButton.classList.toggle("open");
    navList.classList.toggle("open");
});
