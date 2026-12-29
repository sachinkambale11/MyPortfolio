window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 25px rgba(168, 85, 247, 0.2)";
    } else {
        header.style.boxShadow = "none";
    }

});


// Scroll Reveal Animation

const sections = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function (section) {
    section.classList.add("reveal");
    observer.observe(section);
});


// Current Year

document.querySelector("footer p").innerHTML =
    `© ${new Date().getFullYear()} Sachin Kambale. All Rights Reserved.`;


// Console Message

console.log("Sachin Portfolio Website Loaded Successfully!");


