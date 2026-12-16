/* =========================================
   Portfolio - Furqan Basit Mehdi
   Main JavaScript file
   ========================================= */

/* ---------- SETTINGS ----------
   Meeting booking link (Calendly / Google Calendar booking page).
   This is a TEMPORARY link. Replace it with your own link, for example:
   "https://calendly.com/your-username/30min"
   Every "Book a Meeting" button on the website will use this link. */
var MEETING_LINK = "https://calendly.com/";


/* ---------- 0. Apply saved theme as early as possible ---------- */
(function () {
    var savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }
})();

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Book a Meeting buttons use the link from SETTINGS ---------- */
    document.querySelectorAll(".meeting-link").forEach(function (link) {
        link.href = MEETING_LINK;
    });


    /* ---------- 1. Current year in footer ---------- */
    document.querySelectorAll(".year").forEach(function (span) {
        span.textContent = new Date().getFullYear();
    });


    /* ---------- 2. Light / dark theme toggle ---------- */
    var themeToggle = document.getElementById("themeToggle");

    function updateThemeIcon() {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        themeToggle.innerHTML = isDark
            ? '<i class="bi bi-sun-fill"></i>'
            : '<i class="bi bi-moon-stars-fill"></i>';
    }

    if (themeToggle) {
        updateThemeIcon();
        themeToggle.addEventListener("click", function () {
            var current = document.documentElement.getAttribute("data-theme");
            var next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
            updateThemeIcon();
        });
    }


    /* ---------- 3. Navbar shrinks + back-to-top button on scroll ---------- */
    var nav = document.getElementById("siteNav");
    var backToTop = document.getElementById("backToTop");

    function onScroll() {
        var scrolled = window.scrollY > 60;
        if (nav) {
            nav.classList.toggle("scrolled", scrolled);
        }
        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 400);
        }
    }

    window.addEventListener("scroll", onScroll);
    onScroll();

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }


    /* ---------- 4. Profile picture loader ----------
       Looks inside the "images" folder for profile.jpg, profile.jpeg,
       profile.png or profile.webp. If one is found it is shown,
       otherwise the placeholder stays. */
    var profileBoxes = document.querySelectorAll(".profile-ring");
    var possibleFiles = [
        "images/profile.jpg",
        "images/profile.jpeg",
        "images/profile.png",
        "images/profile.webp"
    ];

    function tryImage(index) {
        if (index >= possibleFiles.length) {
            return; // nothing found, keep the placeholder
        }
        var testImg = new Image();
        testImg.onload = function () {
            profileBoxes.forEach(function (box) {
                var img = box.querySelector(".profile-img");
                var placeholder = box.querySelector(".profile-placeholder");
                img.src = possibleFiles[index];
                img.classList.remove("d-none");
                placeholder.classList.add("d-none");
            });
        };
        testImg.onerror = function () {
            tryImage(index + 1);
        };
        testImg.src = possibleFiles[index];
    }

    if (profileBoxes.length > 0) {
        tryImage(0);
    }


    /* ---------- 5. Typing effect on the home page ---------- */
    var typedText = document.getElementById("typedText");

    if (typedText) {
        var words = [
            "Cyber Security Enthusiast",
            "TikTok Shop Manager",
            "Content Creator",
            "ACCA Student",
            "Hackathon Winner"
        ];
        var wordIndex = 0;
        var charIndex = words[0].length;
        var deleting = true;

        function typeLoop() {
            var word = words[wordIndex];

            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }
            typedText.textContent = word.substring(0, charIndex);

            var delay = deleting ? 45 : 90;

            if (!deleting && charIndex === word.length) {
                delay = 1800;          // pause on the full word
                deleting = true;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 400;
            }
            setTimeout(typeLoop, delay);
        }

        setTimeout(typeLoop, 2000);
    }


    /* ---------- 6. Counting numbers (stats) ---------- */
    function runCounter(el) {
        var target = parseInt(el.getAttribute("data-target"), 10);
        var prefix = el.getAttribute("data-prefix") || "";
        var suffix = el.getAttribute("data-suffix") || "";
        var steps = 60;
        var current = 0;
        var step = 0;

        var timer = setInterval(function () {
            step++;
            current = Math.round((target * step) / steps);
            el.textContent = prefix + current + suffix;
            if (step >= steps) {
                clearInterval(timer);
            }
        }, 25);
    }


    /* ---------- 7. Scroll reveal, counters and skill bars ----------
       Elements appear when they come into view. */
    var revealItems = document.querySelectorAll(".reveal");

    function showElement(el) {
        el.classList.add("visible");

        el.querySelectorAll(".counter").forEach(function (counter) {
            if (!counter.dataset.done) {
                counter.dataset.done = "yes";
                runCounter(counter);
            }
        });

        el.querySelectorAll(".progress-bar").forEach(function (bar) {
            bar.style.width = bar.getAttribute("data-width") + "%";
        });
    }

    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    showElement(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealItems.forEach(function (item) {
            observer.observe(item);
        });
    } else {
        revealItems.forEach(showElement);   // very old browsers: just show everything
    }


    /* ---------- 8. Achievement filter buttons ---------- */
    var filterButtons = document.querySelectorAll(".btn-filter");
    var achievementItems = document.querySelectorAll(".achievement-item");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var selected = button.getAttribute("data-filter");

            filterButtons.forEach(function (b) {
                b.classList.remove("active");
            });
            button.classList.add("active");

            achievementItems.forEach(function (item) {
                var category = item.getAttribute("data-category");
                if (selected === "all" || selected === category) {
                    item.classList.remove("d-none");
                } else {
                    item.classList.add("d-none");
                }
            });
        });
    });


    /* ---------- 9. Contact form: character counter ---------- */
    var messageBox = document.getElementById("message");
    var charCount = document.getElementById("charCount");

    if (messageBox && charCount) {
        messageBox.addEventListener("input", function () {
            charCount.textContent = messageBox.value.length;
        });
    }


    /* ---------- 10. Contact form validation ---------- */
    var form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var name = document.getElementById("name");
            var email = document.getElementById("email");
            var subject = document.getElementById("subject");
            var message = document.getElementById("message");
            var alertBox = document.getElementById("formAlert");

            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            var isValid = true;

            // helper to mark a field as valid / invalid
            function check(field, condition) {
                if (condition) {
                    field.classList.remove("is-invalid");
                    field.classList.add("is-valid");
                } else {
                    field.classList.remove("is-valid");
                    field.classList.add("is-invalid");
                    isValid = false;
                }
            }

            check(name, name.value.trim() !== "");
            check(email, emailPattern.test(email.value.trim()));
            check(subject, subject.value !== "");
            check(message, message.value.trim().length >= 10);

            if (!isValid) {
                alertBox.className = "alert alert-danger";
                alertBox.innerHTML = '<i class="bi bi-exclamation-triangle-fill"></i> Please fix the highlighted fields and try again.';
                return;
            }

            // Open the visitor's email app with the message filled in
            var body = "Name: " + name.value.trim() +
                       "\nEmail: " + email.value.trim() +
                       "\n\n" + message.value.trim();

            var mailLink = "mailto:mcsbali9@gmail.com" +
                           "?subject=" + encodeURIComponent("Portfolio: " + subject.value) +
                           "&body=" + encodeURIComponent(body);

            window.location.href = mailLink;

            alertBox.className = "alert alert-success";
            alertBox.innerHTML = '<i class="bi bi-check-circle-fill"></i> Thank you, ' +
                name.value.trim() + "! Your email app has been opened so you can send the message.";

            form.reset();
            charCount.textContent = "0";
            form.querySelectorAll(".is-valid").forEach(function (f) {
                f.classList.remove("is-valid");
            });
        });
    }


    /* ---------- 11. Copy email button ---------- */
    var copyBtn = document.getElementById("copyEmail");

    if (copyBtn) {
        copyBtn.addEventListener("click", function () {
            var emailText = "mcsbali9@gmail.com";

            function done() {
                copyBtn.innerHTML = '<i class="bi bi-check2"></i> Copied!';
                setTimeout(function () {
                    copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copy Email';
                }, 2000);
            }

            if (navigator.clipboard) {
                navigator.clipboard.writeText(emailText).then(done, function () {
                    window.prompt("Copy this email:", emailText);
                });
            } else {
                window.prompt("Copy this email:", emailText);
            }
        });
    }
});
