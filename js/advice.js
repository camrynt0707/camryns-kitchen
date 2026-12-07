const menuButton = document.querySelector(".menu-bars");
const navList = document.querySelector(".nav-list");
const adviceToggles = document.querySelectorAll(".advice-toggle");

menuButton.addEventListener("click", function() {
    menuButton.classList.toggle("open");
    navList.classList.toggle("open");
});

// Toggle adapted from: https://www.w3schools.com/howto/tryit.asp?filename=tryhow_js_collapsible_symbol
adviceToggles.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".advice-card");
        const content = card.querySelector(".advice-body");

        card.classList.toggle("open");

        if (card.classList.contains("open")) {
            content.style.maxHeight = content.scrollHeight + "px";
        } else {
            content.style.maxHeight = "0px";
        }
    });
});