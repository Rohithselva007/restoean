document.addEventListener("DOMContentLoaded", () => {
    // =========================
    // Mobile Menu
    // =========================
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.querySelector(".nav");

    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => {
            nav.classList.toggle("active");

            const icon = menuBtn.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-times");
            }
        });
    }

    // =========================
    // Smooth Scroll Navigation
    // =========================
    const sectionMap = {
        Home: "#index",
        About: "#about",
        Menu: "#menu",
        Contact: "#footer",
        Booking: "#reservation",
        "Our Team": "#team",
        Textimonial: "#testimonial"
    };

    document.querySelectorAll(".nav a").forEach(link => {
        link.addEventListener("click", e => {
            const text = link.textContent.trim();

            if (sectionMap[text]) {
                e.preventDefault();

                const target = document.querySelector(sectionMap[text]);

                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

                nav?.classList.remove("active");
            }
        });
    });

    // =========================
    // Book Table Buttons
    // =========================
    document
        .querySelectorAll(".book-table, .book button")
        .forEach(button => {
            button.addEventListener("click", () => {
                document
                    .getElementById("reservation")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });
            });
        });

    // =========================
    // Read More Button
    // =========================
    const readMoreBtn = document.querySelector(".read-more");

    if (readMoreBtn) {
        readMoreBtn.addEventListener("click", () => {
            document
                .getElementById("team")
                ?.scrollIntoView({
                    behavior: "smooth"
                });
        });
    }

    // =========================
    // Reservation Form
    // =========================
    const reservationForm = document.querySelector(
        ".reservation-form form"
    );

    if (reservationForm) {
        reservationForm.addEventListener("submit", e => {
            e.preventDefault();

            const name =
                reservationForm.querySelector(
                    'input[type="text"]'
                )?.value;

            const email =
                reservationForm.querySelector(
                    'input[type="email"]'
                )?.value;

            const people =
                reservationForm.querySelector("select")?.value;

            if (!name || !email || !people) {
                alert("Please fill all required fields.");
                return;
            }

            alert(
                `Thank you ${name}! Your reservation for ${people} guest(s) has been received.`
            );

            reservationForm.reset();
        });
    }

    // =========================
    // Newsletter Form
    // =========================
    const newsletterForm =
        document.querySelector(".newsletter form");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", e => {
            e.preventDefault();

            const email =
                newsletterForm.querySelector(
                    'input[type="email"]'
                )?.value;

            if (!email) {
                alert("Please enter your email.");
                return;
            }

            alert("Successfully subscribed!");
            newsletterForm.reset();
        });
    }

    // =========================
    // Video Button
    // =========================
    const playBtn = document.querySelector(".play-btn");

    if (playBtn) {
        playBtn.addEventListener("click", () => {
            window.open(
                "https://www.youtube.com",
                "_blank"
            );
        });
    }

    // =========================
    // Testimonial Slider
    // =========================
    const testimonials =
        document.querySelectorAll(".testimonial-item");

    let current = 0;

    function showTestimonial(index) {
        testimonials.forEach(item =>
            item.classList.remove("active")
        );

        testimonials[index].classList.add("active");
    }

    if (testimonials.length > 0) {
        setInterval(() => {
            current++;

            if (current >= testimonials.length) {
                current = 0;
            }

            showTestimonial(current);
        }, 4000);
    }

    // =========================
    // Scroll Animation
    // =========================
    const animatedElements = document.querySelectorAll(
        ".card, .menu-item, .team-member, .testimonial-item"
    );

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    animatedElements.forEach(el => observer.observe(el));

    // =========================
    // Active Header On Scroll
    // =========================
    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header?.classList.add("sticky");
        } else {
            header?.classList.remove("sticky");
        }
    });

    // =========================
    // Food Menu Tabs
    // =========================
    const tabButtons =
        document.querySelectorAll(".tab-btn");

    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(tab =>
                tab.classList.remove("active")
            );

            btn.classList.add("active");
        });
    });

    // =========================
    // Current Year Footer
    // =========================
    const yearElement =
        document.querySelector(".footer-bottom p");

    if (yearElement) {
        yearElement.innerHTML =
            yearElement.innerHTML.replace(
                "&copy;",
                `&copy; ${new Date().getFullYear()}`
            );
    }
});