// back to top button
document.getElementById("scrollTopBtn").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// highlight active section in nav
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
    let current = "";
    const nearBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 40;

    if (nearBottom) {
        current = sections[sections.length - 1].getAttribute("id");
    } else {
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 80) {
                current = section.getAttribute("id");
            }
        });
    }

    navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
