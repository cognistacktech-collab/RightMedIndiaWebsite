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

const vlogGrid = document.getElementById("vlogGrid");

function parseYouTubeId(value) {
    try {
        const url = new URL(value);
        const host = url.hostname.replace(/^www\./, "");
        if (host === "youtu.be") return url.pathname.slice(1).split("/")[0] || null;
        if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
            if (url.pathname === "/watch") return url.searchParams.get("v");
            const parts = url.pathname.split("/").filter(Boolean);
            if (["shorts", "embed", "live"].includes(parts[0])) return parts[1] || null;
        }
    } catch (_) {}
    return null;
}

function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
}

async function loadVlogs() {
    if (!vlogGrid) return;
    try {
        const response = await fetch("data/vlogs.json", { cache: "no-store" });
        if (!response.ok) throw new Error("Unable to load vlogs");
        const allVlogs = await response.json();
        const vlogs = allVlogs
            .filter(function (vlog) { return vlog.status === "published"; })
            .sort(function (a, b) { return String(b.publishDate).localeCompare(String(a.publishDate)); });

        if (!vlogs.length) {
            vlogGrid.innerHTML = '<p class="vlog-empty">New vlogs will appear here soon.</p>';
            return;
        }

        vlogGrid.innerHTML = vlogs.map(function (vlog) {
            const videoId = parseYouTubeId(vlog.url);
            if (!videoId) return "";
            const thumbnail = vlog.thumbnailUrl || "https://img.youtube.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg";
            return [
                '<article class="vlog-card">',
                '<img class="vlog-thumbnail" src="' + escapeHtml(thumbnail) + '" alt="" loading="lazy">',
                '<div class="vlog-body">',
                '<div class="vlog-meta"><span class="vlog-category">' + escapeHtml(vlog.category) + '</span>',
                '<time datetime="' + escapeHtml(vlog.publishDate) + '">' + escapeHtml(vlog.publishDate) + '</time></div>',
                '<h3>' + escapeHtml(vlog.title) + '</h3>',
                '<p>' + escapeHtml(vlog.description) + '</p>',
                '<a class="btn btn-orange vlog-watch" href="https://www.youtube.com/watch?v=' + encodeURIComponent(videoId) + '" target="_blank" rel="noopener noreferrer" data-video-id="' + encodeURIComponent(videoId) + '">Watch Video</a>',
                '</div></article>'
            ].join("");
        }).join("");

        vlogGrid.querySelectorAll(".vlog-watch").forEach(function (link) {
            link.addEventListener("click", function (event) {
                if (window.innerWidth < 640) return;
                event.preventDefault();
                openVlogPlayer(decodeURIComponent(link.dataset.videoId));
            });
        });
    } catch (_) {
        vlogGrid.innerHTML = '<p class="vlog-empty">Vlogs are temporarily unavailable. Please check back soon.</p>';
    }
}

function openVlogPlayer(videoId) {
    let dialog = document.getElementById("vlogDialog");
    if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.id = "vlogDialog";
        dialog.className = "vlog-dialog";
        dialog.innerHTML = '<div class="vlog-dialog-inner"><button class="vlog-dialog-close" type="button" aria-label="Close video">×</button><iframe title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>';
        document.body.appendChild(dialog);
        dialog.querySelector(".vlog-dialog-close").addEventListener("click", function () { dialog.close(); });
        dialog.addEventListener("close", function () { dialog.querySelector("iframe").src = ""; });
    }
    dialog.querySelector("iframe").src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId);
    dialog.showModal();
}

loadVlogs();
