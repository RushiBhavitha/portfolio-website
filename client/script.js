// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    // ================= GET INPUT VALUES =================

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const message = document.getElementById("message").value;

    // ================= SEND DATA TO BACKEND =================

    try {

        const response = await fetch("http://localhost:5000/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                message
            })

        });

        const data = await response.json();

        // ================= SUCCESS MESSAGE =================

        alert(data.message);

        // ================= RESET FORM =================

        contactForm.reset();

    } catch (error) {

        console.log(error);

        alert("Something went wrong!");

    }

});


// ================= SMOOTH ACTIVE NAVIGATION =================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// ================= SCROLL ANIMATION =================

const cards = document.querySelectorAll(
    ".skill-card, .project-card"
);

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (cardTop < windowHeight - 100) {

            card.style.opacity = "1";

            card.style.transform = "translateY(0px)";

        }

    });

});


// ================= INITIAL CARD STYLE =================

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(50px)";

    card.style.transition = "all 0.6s ease";

});