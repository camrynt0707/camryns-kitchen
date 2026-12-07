const menuButton = document.querySelector(".menu-bars");
const navList = document.querySelector(".nav-list");

const sortDropdown = document.querySelector("#sort-dishes");
const yearDropdown = document.querySelector("#filter-year");
const timeline = document.querySelector(".cooking-timeline");
const dishes = Array.from(
    timeline.querySelectorAll(".timeline-entry")
);

menuButton.addEventListener("click", function() {
    menuButton.classList.toggle("open");
    navList.classList.toggle("open");
});

// Sorting methods adapted from https://www.w3schools.com/js/js_array_sort.asp and 
// https://www.w3schools.com/tags/att_data-.asp 
sortDropdown.addEventListener("change", function() {
    const sortBy = sortDropdown.value;

    dishes.sort(function (a, b) {
        if (sortBy === "date-asc") {
            const yearDifference = a.getAttribute("data-year") - b.getAttribute("data-year");

            if (yearDifference !== 0) {
                return yearDifference;
            }

            return a.getAttribute("data-month") - b.getAttribute("data-month");
        } else if (sortBy === "date-desc") {
            const yearDifference = b.getAttribute("data-year") - a.getAttribute("data-year");

            if (yearDifference !== 0) {
                return yearDifference;
            }

            return b.getAttribute("data-month") - a.getAttribute("data-month");
        } else if (sortBy === "rating-desc") {
            return b.getAttribute("data-rating") - a.getAttribute("data-rating");
        } else if (sortBy === "rating-asc") {
            return a.getAttribute("data-rating") - b.getAttribute("data-rating");
        } else if (sortBy === "difficulty-asc") {
            return a.getAttribute("data-difficulty") - b.getAttribute("data-difficulty");
        } else if (sortBy === "difficulty-desc") {
            return b.getAttribute("data-difficulty") - a.getAttribute("data-difficulty");
        } else if (sortBy === "affordability-desc") {
            return b.getAttribute("data-affordability") - a.getAttribute("data-affordability");
        } else {
            return a.getAttribute("data-affordability") - b.getAttribute("data-affordability");
        }
    });

    dishes.forEach(function (dish) {
        timeline.appendChild(dish);
    });
});


yearDropdown.addEventListener("change", function () {
    const selectedYear = yearDropdown.value;

    dishes.forEach(function (dish) {
        const year = dish.getAttribute("data-year");

        if (selectedYear === "all" || year === selectedYear) {
            dish.hidden = false;
        } else {
            dish.hidden = true;
        }
    });
});