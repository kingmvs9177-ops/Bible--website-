// ===== Side Menu =====
function openMenu() {
    document.getElementById("sidebar").classList.toggle("active");
}

// ===== Dark Mode =====
function toggleDarkMode() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

// ===== Theme Save =====
window.onload = function () {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
};

// ===== Scroll to Top =====
function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ===== Card Animation =====
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});

// ===== Smooth Scroll =====
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function (e) {
        const id = this.getAttribute("href");

        if (id.startsWith("#")) {
            e.preventDefault();

            document.querySelector(id).scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});