// Navbar Active Link
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

// Hire Me Button
const hireBtn = document.querySelector(".btn1");

hireBtn.addEventListener("click", () => {
    alert("Thank you for visiting my portfolio!");
});

// Read More Button
const readMoreBtn = document.querySelectorAll(".btn1")[1];

readMoreBtn.addEventListener("click", () => {
    alert("I am passionate about Frontend Development and creating responsive websites.");
});

// Social Icons
const linkedin = document.querySelector(".bi-linkedin");
const instagram = document.querySelector(".bi-instagram");
const github = document.querySelector(".bi-github");

linkedin.addEventListener("click", () => {
    window.open("https://linkedin.com", "_blank");
});
instagram.addEventListener("click", () => {
    window.open("https://instagram.com", "_blank");
});

github.addEventListener("click", () => {
    window.open("https://github.com", "_blank");
});

// Project Buttons
const projectBtns = document.querySelectorAll(".project .btn1");

projectBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Project Demo Coming Soon!");
    });
});

const cards = document.querySelectorAll(".card, .card1, .card3");

function revealCards() {

    cards.forEach(card => {

        const position = card.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", revealCards);

revealCards();

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("result");

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
        result.innerHTML =
            "<p class='error'>Please enter your name</p>";
        return;
    }

    if (!emailPattern.test(email)) {
        result.innerHTML =
            "<p class='error'>Enter valid email address</p>";
        return;
    }

    if (subject === "") {
        result.innerHTML =
            "<p class='error'>Please enter subject</p>";
        return;
    }

    if (message.length < 10) {
        result.innerHTML =
            "<p class='error'>Message must be at least 10 characters</p>";
        return;
    }

    result.innerHTML =
        "<p class='success'>Message Sent Successfully ✓</p>";

    form.reset();

});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});