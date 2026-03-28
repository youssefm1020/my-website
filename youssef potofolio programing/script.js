// Message Button
function showMessage() {
    alert("Hello 👋");
}

// Dark Mode
const btn = document.getElementById("dark-btn");
const icon = document.querySelector(".icon");

btn.onclick = function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        icon.textContent = "🌙";
    } else {
        icon.textContent = "☀️";
    }
};



// ================= NAV =================
const links = document.querySelectorAll(".nav-item");
const indicator = document.querySelector(".indicator");
const sections = document.querySelectorAll(".section");

// ================= UNDERLINE =================
function moveIndicator(el) {
    const rect = el.getBoundingClientRect();
    const parentRect = el.parentElement.parentElement.getBoundingClientRect();

    indicator.style.width = rect.width + "px";
    indicator.style.left = (rect.left - parentRect.left) + "px";
}

// ================= ACTIVE FUNCTION =================
function setActive(el) {
    links.forEach(l => l.classList.remove("active"));
    el.classList.add("active");
    moveIndicator(el);
}

// ================= CLICK =================
links.forEach(link => {
    link.addEventListener("click", function () {
        setActive(this);
    });
});

// ================= SCROLL SHOW (FIXED) =================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

sections.forEach(sec => observer.observe(sec));

// ================= SCROLL SPY =================

window.addEventListener("scroll", () => {
    let current = "home"; // 👈 مهم جدًا (افتراضي)

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.id;
        }
    });

    links.forEach(link => {
        if (link.getAttribute("href") === "#" + current) {
            setActive(link);
        }
    });
});

// ================= LOAD =================
window.addEventListener("load", () => {
    const active = document.querySelector(".nav-item.active");
    if (active) moveIndicator(active);
});

