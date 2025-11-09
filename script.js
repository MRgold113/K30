// Optional: Add functionality to toggle dropdown menu on mobile
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".dropdown > a").forEach(menu => {
        menu.addEventListener("click", event => {
            event.preventDefault();
            event.target.nextElementSibling.classList.toggle("show");
        });
    });
});
