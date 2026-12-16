const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function closeNavigation() {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("open");
}

if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
        const isOpen = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        siteNav.classList.toggle("open", !isOpen);
    });

    siteNav.addEventListener("click", function (event) {
        if (event.target.closest("a")) closeNavigation();
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) closeNavigation();
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeNavigation();
});

const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
const sections = Array.from(document.querySelectorAll("main section[id]"));

function updateActiveNavigation() {
    const marker = window.scrollY + 150;
    let activeId = "home";

    sections.forEach(function (section) {
        if (section.offsetTop <= marker) activeId = section.id;
    });

    navLinks.forEach(function (link) {
        const target = link.getAttribute("href").slice(1);
        const active = target === activeId;
        link.classList.toggle("active", active);
        if (active) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
updateActiveNavigation();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach(function (element) { revealObserver.observe(element); });
} else {
    revealElements.forEach(function (element) { element.classList.add("visible"); });
}

const floatingWhatsapp = document.getElementById("floatingWhatsapp");
const whatsappDialog = document.getElementById("whatsappDialog");
const dialogClose = document.getElementById("dialogClose");

function openWhatsappDialog() {
    if (!whatsappDialog) return;
    const inquiry = sessionStorage.getItem("rightmedInquiry");
    if (inquiry) {
        const choices = whatsappDialog.querySelectorAll("a");
        choices.forEach(function (choice, index) {
            const phone = index === 0 ? "918650811298" : "918076639819";
            choice.href = "https://wa.me/" + phone + "?text=" + inquiry;
        });
    }
    whatsappDialog.hidden = false;
    floatingWhatsapp.setAttribute("aria-expanded", "true");
    const firstChoice = whatsappDialog.querySelector("a");
    if (firstChoice) firstChoice.focus();
}

function closeWhatsappDialog() {
    if (!whatsappDialog) return;
    whatsappDialog.hidden = true;
    if (floatingWhatsapp) {
        floatingWhatsapp.setAttribute("aria-expanded", "false");
        floatingWhatsapp.focus();
    }
}

if (floatingWhatsapp) {
    floatingWhatsapp.addEventListener("click", openWhatsappDialog);
}
if (dialogClose) dialogClose.addEventListener("click", closeWhatsappDialog);
if (whatsappDialog) {
    whatsappDialog.addEventListener("click", function (event) {
        if (event.target === whatsappDialog) closeWhatsappDialog();
    });
    whatsappDialog.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeWhatsappDialog();
    });
}

const appointmentForm = document.getElementById("appointmentForm");
const formStatus = document.getElementById("formStatus");
const dateField = document.getElementById("date");

if (dateField) {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .split("T")[0];
    dateField.min = localToday;
}

function setStatus(message, type) {
    if (!formStatus) return;
    formStatus.className = "form-status " + type;
    formStatus.textContent = message;
}

function cleanPhone(phone) {
    return phone.replace(/\D/g, "");
}

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!appointmentForm.checkValidity()) {
            setStatus("Please complete all required fields correctly.", "error");
            appointmentForm.reportValidity();
            return;
        }

        const fullName = document.getElementById("fullName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const goal = document.getElementById("goal").value;
        const mode = document.getElementById("mode").value;
        const consultant = document.getElementById("consultant").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const message = document.getElementById("message").value.trim();
        const phoneDigits = cleanPhone(phone);

        if (phoneDigits.length < 7 || phoneDigits.length > 15) {
            setStatus("Please enter a valid phone or WhatsApp number.", "error");
            document.getElementById("phone").focus();
            return;
        }

        if (dateField && date < dateField.min) {
            setStatus("Please choose today or a future date.", "error");
            dateField.focus();
            return;
        }

        const whatsappMessage = [
            "Hello RightMed India,",
            "",
            "Appointment / consultation inquiry:",
            "Customer name: " + fullName,
            "Phone number: " + phone,
            "Email: " + (email || "Not provided"),
            "Consultation goal: " + goal,
            "Preferred mode: " + mode,
            "Preferred consultant: " + consultant,
            "Preferred date: " + date,
            "Preferred time: " + time,
            "Additional message: " + (message || "None"),
            "",
            "Please confirm appointment availability."
        ].join("\n");

        const encodedMessage = encodeURIComponent(whatsappMessage);

        if (consultant === "Lokesh Kumar") {
            setStatus("Opening WhatsApp for Lokesh Kumar. The appointment is not confirmed until you receive direct confirmation.", "success");
            window.open("https://wa.me/918650811298?text=" + encodedMessage, "_blank", "noopener,noreferrer");
        } else if (consultant === "Kavita Verma") {
            setStatus("Opening WhatsApp for Kavita Verma. The appointment is not confirmed until you receive direct confirmation.", "success");
            window.open("https://wa.me/918076639819?text=" + encodedMessage, "_blank", "noopener,noreferrer");
        } else {
            sessionStorage.setItem("rightmedInquiry", encodedMessage);
            setStatus("Choose Lokesh Kumar or Kavita Verma below to share the inquiry through WhatsApp.", "success");
            openWhatsappDialog();
        }
    });
}
