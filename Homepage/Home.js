document.addEventListener("DOMContentLoaded", function () {

    const dropdown = document.getElementById("product-dropdown");
    const dropdownBtn = document.getElementById("product-btn");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    // Always start hidden
    dropdown.classList.remove("active-click");

    // Toggle dropdown ONLY on click
    dropdownBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle("active-click");
    });

});
