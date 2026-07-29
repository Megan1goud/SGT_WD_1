const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

document.querySelectorAll(".service-card,.box,.price-card,.stat,.glass-card").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(60px)";
    el.style.transition = "all .8s ease";
    observer.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

const counters = document.querySelectorAll(".stat h2");

const runCounter = () => {
    counters.forEach(counter => {

        const text = counter.innerText;

        const number = parseInt(text.replace(/\D/g, ""));

        const suffix = text.replace(/[0-9]/g, "");

        let count = 0;

        const speed = Math.ceil(number / 80);

        const update = () => {

            count += speed;

            if (count >= number) {
                counter.innerText = number + suffix;
            } else {
                counter.innerText = count + suffix;
                requestAnimationFrame(update);
            }

        };

        update();

    });
};

let executed = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!executed && window.scrollY > stats.offsetTop - 500) {
        executed = true;
        runCounter();
    }

});