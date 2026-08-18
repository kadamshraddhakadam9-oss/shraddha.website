// ===============================
// Smooth Scroll to Career Section
// ===============================

function scrollToCareers() {

    document.getElementById("careers").scrollIntoView({
        behavior: "smooth"
    });

}


// ===============================
// Get Started Button
// ===============================

function showMessage() {

    alert(
        "Welcome to CareerPath! 🚀\n\n" +
        "Start exploring career paths and build your future."
    );

}


// ===============================
// Career Information
// ===============================

function careerInfo(career) {

    let message = "";

    if (career === "Software Development") {

        message =
            "Software Development Roadmap:\n\n" +
            "1. HTML & CSS\n" +
            "2. JavaScript\n" +
            "3. Programming Language\n" +
            "4. Database\n" +
            "5. Git & GitHub\n" +
            "6. Build Projects";

    }

    else if (career === "AI & Machine Learning") {

        message =
            "AI & Machine Learning Roadmap:\n\n" +
            "1. Python\n" +
            "2. Mathematics\n" +
            "3. Statistics\n" +
            "4. Machine Learning\n" +
            "5. Deep Learning\n" +
            "6. AI Projects";

    }

    else if (career === "Cyber Security") {

        message =
            "Cyber Security Roadmap:\n\n" +
            "1. Computer Networks\n" +
            "2. Linux\n" +
            "3. Cyber Security Basics\n" +
            "4. Ethical Hacking\n" +
            "5. Network Security\n" +
            "6. Security Projects";

    }

    else if (career === "Data Science") {

        message =
            "Data Science Roadmap:\n\n" +
            "1. Python\n" +
            "2. Statistics\n" +
            "3. SQL\n" +
            "4. Data Analysis\n" +
            "5. Machine Learning\n" +
            "6. Data Science Projects";

    }

    alert(message);

}


// ===============================
// Scroll Animation
// ===============================

const elements = document.querySelectorAll(
    ".career-box, .road-step, .skill-item"
);

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


elements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "0.7s ease";

    observer.observe(element);

});


// ===============================
// Mobile Menu
// ===============================

const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", () => {

    navLinks.classList.toggle("mobile-menu");

});