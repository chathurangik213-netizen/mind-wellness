
// ===================================
// MIND & WELLNESS WEBSITE
// JavaScript Features
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. Dark Mode Button
    const darkButton = document.createElement("button");

    darkButton.textContent = "🌙 Dark Mode";
    darkButton.className = "dark-mode-btn";

    document.body.appendChild(darkButton);

    darkButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkButton.textContent = "☀️ Light Mode";
        } else {
            darkButton.textContent = "🌙 Dark Mode";
        }

    });


    // 2. Back to Top Button
    const topButton = document.createElement("button");

    topButton.textContent = "↑";
    topButton.className = "top-button";

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 3. Smooth Scrolling
    document.querySelectorAll('nav a[href^="#"], .welcome a[href^="#"]')
        .forEach(function (link) {

            link.addEventListener("click", function (event) {

                const target = document.querySelector(
                    this.getAttribute("href")
                );

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }

            });

        });


    // 4. Automatically Update Footer Year
    const footerYear = document.querySelector("footer p:last-child");

    if (footerYear) {
        footerYear.textContent =
            "© " + new Date().getFullYear() +
            " Mind & Wellness. All Rights Reserved.";
    }

    // 5. Automatic Image Slideshow

    const slides = document.querySelectorAll(".slideshow .slide");

    if (slides.length > 0) {

        let currentSlide = 0;

        setInterval(function () {

            slides[currentSlide].classList.remove("active");

            currentSlide = (currentSlide + 1) % slides.length;

            slides[currentSlide].classList.add("active");

        }, 3000);

    }

    // 6. Contact Form Validation

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all fields.");
                return;
            }

            alert("Thank you, " + name +
                  "! Your message form is ready.");

            contactForm.reset();

        });

    }

    // 7. Reading Progress Bar

    const progressBar = document.getElementById("progress-bar");

    if (progressBar) {

        window.addEventListener("scroll", function () {

            const scrollTop = document.documentElement.scrollTop;

            const scrollHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            const progress =
                (scrollTop / scrollHeight) * 100;

            progressBar.style.width = progress + "%";

        });

    }

    // 8. Welcome Popup

    const welcomePopup =
        document.getElementById("welcomePopup");

    const closePopup =
        document.getElementById("closePopup");

    if (welcomePopup && closePopup) {

        welcomePopup.style.display = "flex";

        closePopup.addEventListener("click", function () {
            welcomePopup.style.display = "none";
        });

    }

    // 9. Automatic Positive Thoughts

    const positiveThoughts = [
        {
            title: "Believe in Yourself",
            text: "Believe in yourself. You are stronger than you think."
        },
        {
            title: "Choose Happiness",
            text: "Happiness begins with a positive mind and a grateful heart."
        },
        {
            title: "Love Yourself",
            text: "Love yourself, respect yourself and always value your worth."
        },
        {
            title: "Stay Positive",
            text: "Every new day brings a new opportunity to grow and shine."
        },
        {
            title: "Peaceful Mind",
            text: "A peaceful mind creates a beautiful life."
        },
        {
            title: "Never Give Up",
            text: "Never give up. Every small step takes you closer to your dreams."
        },
        {
            title: "Take Care of Yourself",
            text: "Taking care of your mental health is an act of strength."
        },
        {
            title: "Be Grateful",
            text: "Appreciate the little things. They make life beautiful."
        },
        {
            title: "Trust Your Journey",
            text: "Your journey is unique. Grow at your own pace."
        },
        {
            title: "Find Inner Peace",
            text: "Let go of worries, embrace the present and find peace within yourself."
        }
    ];

    const thoughtTitle = document.getElementById("thought-title");
    const thoughtText = document.getElementById("thought-text");
    const thoughtCount = document.getElementById("thought-count");

    if (thoughtTitle && thoughtText && thoughtCount) {

        let thoughtIndex = 0;

        function showThought() {

            thoughtTitle.textContent =
                positiveThoughts[thoughtIndex].title;

            thoughtText.textContent =
                positiveThoughts[thoughtIndex].text;

            thoughtCount.textContent =
                "Thought " + (thoughtIndex + 1) + " of 10";

            thoughtIndex =
                (thoughtIndex + 1) % positiveThoughts.length;
        }

        showThought();

        setInterval(showThought, 5000);

    }
// 10. Mindfulness Breathing Exercise
const breathingCircle = document.getElementById("breathingCircle");
const breathingText = document.getElementById("breathingText");
const startBreathing = document.getElementById("startBreathing");
const stopBreathing = document.getElementById("stopBreathing");

let breathingTimer;
let breathingStep = 0;

if (breathingCircle && breathingText && startBreathing && stopBreathing) {

    startBreathing.addEventListener("click", function () {
        clearInterval(breathingTimer);
        breathingStep = 0;

        function breathingCycle() {
            if (breathingStep === 0) {
                breathingText.textContent = "Breathe In";
                breathingCircle.classList.add("inhale");
                breathingCircle.classList.remove("exhale");
            } else {
                breathingText.textContent = "Breathe Out";
                breathingCircle.classList.remove("inhale");
                breathingCircle.classList.add("exhale");
            }

            breathingStep = 1 - breathingStep;
        }

        breathingCycle();
        breathingTimer = setInterval(breathingCycle, 4000);
    });

    stopBreathing.addEventListener("click", function () {
        clearInterval(breathingTimer);
        breathingCircle.classList.remove("inhale", "exhale");
        breathingText.textContent = "Ready?";
    });
}
// 11. Daily Mood Tracker
const moodButtons = document.querySelectorAll(".mood-btn");
const moodResult = document.getElementById("mood-result");

moodButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedMood = button.getAttribute("data-mood");

        moodResult.textContent = "Your mood today: " + selectedMood + " 💚";

        moodButtons.forEach(function(btn) {
            btn.style.background = "white";
            btn.style.color = "#344b3b";
        });

        button.style.background = "#58745e";
        button.style.color = "white";
    });
});
// 12. Self-Care Checklist Progress
const checklistItems = document.querySelectorAll(
    '.checklist-box input[type="checkbox"]'
);

const progressCount = document.getElementById("progress-count");
const progressFill = document.getElementById("progress-fill");
const progressPercent = document.getElementById("progress-percent");

function updateChecklistProgress() {
    if (!progressCount || !progressFill || !progressPercent) return;

    const completed = document.querySelectorAll(
        '.checklist-box input[type="checkbox"]:checked'
    ).length;

    const total = checklistItems.length;
    const percentage = total > 0 ? (completed / total) * 100 : 0;

    progressCount.textContent = completed + " / " + total + " Completed";
    progressFill.style.width = percentage + "%";
    progressPercent.textContent = Math.round(percentage) + "% Completed";
}

checklistItems.forEach(function(item) {
    item.addEventListener("change", updateChecklistProgress);
});

updateChecklistProgress();
// 13. Daily Gratitude Journal

const gratitudeFields = [
    document.getElementById("gratitude1"),
    document.getElementById("gratitude2"),
    document.getElementById("gratitude3")
];

const saveGratitude = document.getElementById("saveGratitude");
const gratitudeMessage = document.getElementById("gratitudeMessage");

// Load saved entries
if (gratitudeFields.every(field => field) && saveGratitude) {

    gratitudeFields.forEach(function(field, index) {
        field.value = localStorage.getItem("gratitude" + (index + 1)) || "";
    });

    saveGratitude.addEventListener("click", function() {

        gratitudeFields.forEach(function(field, index) {
            localStorage.setItem(
                "gratitude" + (index + 1),
                field.value
            );
        });

        gratitudeMessage.textContent =
            "Your gratitude entries have been saved! 💚";
    });
}
// Website Search Box
const searchInput = document.getElementById("websiteSearch");
const searchButton = document.getElementById("searchButton");
const searchMessage = document.getElementById("searchMessage");

function searchWebsite() {
    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
        searchMessage.textContent = "Please enter a topic to search.";
        return;
    }

    const sections = document.querySelectorAll(
        "section:not(.website-search)"
    );

    let foundSection = null;

    sections.forEach(function(section) {
        if (!foundSection &&
            section.textContent.toLowerCase().includes(query)) {
            foundSection = section;
        }
    });

    if (foundSection) {
        const heading = foundSection.querySelector("h1, h2, h3");
        const title = heading ? heading.textContent : "Matching section";

        searchMessage.textContent = "Found: " + title;

        foundSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    } else {
        searchMessage.textContent =
            "No matching topic found. Try another word.";
    }
}

if (searchButton && searchInput) {
    searchButton.addEventListener("click", searchWebsite);

    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchWebsite();
        }
    });
}
});
