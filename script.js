
const canvas = document.getElementById("wave-background");
const ctx = canvas.getContext("2d");

let width;
let height;
let time = 0;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function animateWaves() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < 32; i++) {
        ctx.beginPath();

        for (let x = 0; x <= width; x += 5) {

            const y =
                height * 0.48 +
                i * 13 +
                Math.sin(x * 0.004 + time + i * 0.07) * 85 +
                Math.cos(x * 0.002 - time) * 65;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        const gradient = ctx.createLinearGradient(
            0, 0, width, height
        );

        gradient.addColorStop(0, "rgba(139, 92, 246, 0.03)");
        gradient.addColorStop(0.5, "rgba(167, 139, 250, 0.18)");
        gradient.addColorStop(1, "rgba(139, 92, 246, 0.04)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 0.8;
        ctx.stroke();
    }

    time += 0.008;

    requestAnimationFrame(animateWaves);
}

animateWaves();

// Interactive Shield

const shield = document.querySelector(".shield-model svg");

document.addEventListener("mousemove", (event) => {

    const x = (event.clientX / window.innerWidth - 0.5) * 35;
    const y = (event.clientY / window.innerHeight - 0.5) * 35;

    shield.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

document.addEventListener("mouseleave", () => {

    shield.style.transform = "rotateY(0deg) rotateX(0deg)";

});

// Dark Mode & Light Mode

const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    
themeToggle.innerHTML = isLight
    ? `<svg width="23" height="23" viewBox="0 0 24 24"
        fill="none" stroke="currentColor"
        stroke-width="1.8" stroke-linecap="round"
        stroke-linejoin="round" aria-hidden="true">
        <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1
        9 9 0 1 0 20.9 13.35z"/>
       </svg>`
    : `<svg width="23" height="23" viewBox="0 0 24 24"
        fill="none" stroke="currentColor"
        stroke-width="1.8" stroke-linecap="round"
        stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2 M12 20v2 M4.93 4.93l1.42 1.42
        M17.65 17.65l1.42 1.42 M2 12h2 M20 12h2
        M4.93 19.07l1.42-1.42 M17.65 6.35l1.42-1.42"/>
       </svg>`;


    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

    localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme");

applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle.addEventListener("click", () => {

    const isLight = document.body.classList.contains("light-mode");

    applyTheme(isLight ? "dark" : "light");

});

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".terminal, " +
    ".project-card, " +
    ".credential-card, " +
    ".skill-card, " +
    ".tool-card, " +
    ".timeline-card, " +
    ".contact-intro, " +
    ".contact-card"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}

// Active Navigation

const portfolioSections = document.querySelectorAll("section[id]");

const portfolioNavLinks = document.querySelectorAll(
    '.navbar nav a[href^="#"]'
);

function updateActiveNavigation() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 180;

    portfolioSections.forEach(section => {

        if (scrollPosition >= section.offsetTop) {

            currentSection = section.getAttribute("id");

        }

    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    portfolioNavLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();

// Cursor Spotlight Effect

const cursorGlow = document.getElementById("cursor-glow");

document.addEventListener("mousemove", (e) => {

    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
    cursorGlow.style.opacity = "1";

});

document.addEventListener("mouseleave", () => {

    cursorGlow.style.opacity = "0";

});

// Mobile Navigation

const mobileMenu = document.getElementById("menu-toggle");
const mobileNav = document.querySelector(".navbar nav");

function closeMobileMenu() {

    mobileMenu.classList.remove("open");
    mobileNav.classList.remove("open");

    mobileMenu.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-label", "Open menu");

}

mobileMenu.addEventListener("click", () => {

    const isOpen = mobileMenu.classList.toggle("open");

    mobileNav.classList.toggle("open", isOpen);

    mobileMenu.setAttribute("aria-expanded", isOpen);

    mobileMenu.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});

mobileNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});

document.addEventListener("click", (event) => {

    if (!event.target.closest(".navbar")) {
        closeMobileMenu();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeMobileMenu();
    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 1100) {
        closeMobileMenu();
    }

});

// Interactive Card Spotlight

const spotlightCards = document.querySelectorAll(
    ".project-card, .credential-card, .skill-card, .tool-card, .contact-card, .timeline-card"
);

spotlightCards.forEach((card) => {

    card.classList.add("card-spotlight");

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

});

// Animated Achievement Counters

const achievementCounters = document.querySelectorAll(
    ".achievement-stats .stat-card h3"
);

const achievementObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const originalText = counter.textContent.trim();
            const target = parseInt(originalText, 10);
            const suffix = originalText.includes("+") ? "+" : "";
            const digits = originalText.replace("+", "").length;

            if (window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) {
                observer.unobserve(counter);
                return;
            }

            const duration = 1500;
            const startTime = performance.now();

            function updateCounter(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                const current = Math.floor(target * eased);

                counter.textContent =
                    String(current).padStart(digits, "0") + suffix;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = originalText;
                }
            }

            requestAnimationFrame(updateCounter);
            observer.unobserve(counter);

        });

    },
    { threshold: 0.5 }
);

achievementCounters.forEach(counter => {
    achievementObserver.observe(counter);
});

// Language Switcher

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = localStorage.getItem("portfolio-language") || "en";

const portfolioTranslations = [

    // Contact Section

    ["#contact .section-heading p",
    "08 / GET IN TOUCH", "08 / التواصل"],

    ["#contact .section-heading h2",
    "Let's <span>Connect</span>",
    "لنبقَ على <span>تواصل</span>"],

    ["#contact .availability",
    '<span class="online-dot"></span> Open to Opportunities',
    '<span class="online-dot"></span> متاحة للفرص المهنية'],

    ["#contact .contact-intro h3",
    "Let's build something great.",
    "لنبنِ شيئًا مميزًا معًا."],

    ["#contact .contact-intro p",
    "I'm always interested in learning, collaborating, and exploring new opportunities in cybersecurity, artificial intelligence, and technology.",
    "أسعى دائمًا للتعلم والتعاون واستكشاف الفرص الجديدة في مجالات الأمن السيبراني والذكاء الاصطناعي والتقنية."],

    // GitHub

    ["#contact .contact-card:nth-child(1) p",
    "Explore my projects and repositories",
    "استكشف مشاريعي ومستودعاتي البرمجية"],

    // LinkedIn

    ["#contact .contact-card:nth-child(2) p",
    "Let's connect professionally",
    "لنتواصل مهنيًا"],

    // Email

    ["#contact .contact-card:nth-child(3) h3",
    "Email", "البريد الإلكتروني"],

    ["#contact .contact-card:nth-child(3) p",
    "Get in touch with me",
    "تواصل معي مباشرة"],

    // Resume

    ["#resume-download h3",
    "Resume / CV", "السيرة الذاتية"],

    ["#resume-download p",
    "Download my professional resume",
    "تحميل سيرتي الذاتية"],

    // Footer

    [".footer-logo",
    "Aseel<span>.</span>",
    "أسيل<span>.</span>"],

    [".footer > p:first-of-type",
    "Learn. Build. Secure.",
    "أتعلم. أبني. أحمي."],

    [".footer .copyright",
    "© 2026 Aseel. All rights reserved.",
    "© 2026 أسيل. جميع الحقوق محفوظة."],

    [".footer .footer-credit",
    "Designed & Developed by Aseel <span>♥</span>",
    "تصميم وتطوير أسيل <span>♥</span>"],

    [".footer .back-to-top",
    "↑ Back to Top",
    "↑ العودة للأعلى"],

    // Career Roadmap Section

    ["#roadmap .section-heading p",
    "07 / MY JOURNEY",
    "07 / رحلتي المهنية"],

    ["#roadmap .section-heading h2",
    "My <span>Roadmap</span>",
    "مسيرتي <span>المهنية</span>"],

    // Stage 01

    ["#roadmap .timeline-item:nth-child(1) .timeline-status",
    "COMPLETED", "مكتملة"],

    ["#roadmap .timeline-item:nth-child(1) h3",
    "The Beginning", "البداية"],

    ["#roadmap .timeline-item:nth-child(1) .timeline-card p",
    "Started my journey in cybersecurity, exploring computer systems, networking, and security fundamentals.",
    "بدأت رحلتي في الأمن السيبراني باستكشاف أنظمة الحاسب والشبكات وأساسيات أمن المعلومات."],

    // Stage 02

    ["#roadmap .timeline-item:nth-child(2) .timeline-status",
    "IN PROGRESS", "قيد التقدم"],

    ["#roadmap .timeline-item:nth-child(2) h3",
    "Cybersecurity Diploma", "دبلوم الأمن السيبراني"],

    ["#roadmap .timeline-item:nth-child(2) .timeline-place",
    "Academy of Learning", "أكاديمية التعلم"],

    ["#roadmap .timeline-item:nth-child(2) .timeline-card p:last-of-type",
    "Developing practical knowledge in cybersecurity, networking, programming, and information security.",
    "تطوير المعرفة والمهارات العملية في الأمن السيبراني والشبكات والبرمجة وأمن المعلومات."],

    // Stage 03

    ["#roadmap .timeline-item:nth-child(3) .timeline-status",
    "IN PROGRESS", "قيد التقدم"],

    ["#roadmap .timeline-item:nth-child(3) h3",
    "Artificial Intelligence & Development",
    "الذكاء الاصطناعي والتطوير"],

    ["#roadmap .timeline-item:nth-child(3) .timeline-card p",
    "Exploring modern AI technologies, Python programming, and building practical software projects.",
    "استكشاف تقنيات الذكاء الاصطناعي الحديثة، والبرمجة بلغة بايثون، وبناء المشاريع البرمجية العملية."],

    // Stage 04

    ["#roadmap .timeline-item:nth-child(4) .timeline-status",
    "FUTURE GOAL", "هدف مستقبلي"],

    ["#roadmap .timeline-item:nth-child(4) h3",
    "Professional Certifications",
    "الشهادات الاحترافية"],

    ["#roadmap .timeline-item:nth-child(4) .timeline-card p",
    "Working towards industry-recognized certifications to strengthen my technical and professional knowledge.",
    "السعي للحصول على شهادات احترافية معترف بها لتعزيز معرفتي التقنية وتطوير مهاراتي المهنية."],

    // Stage 05

    ["#roadmap .timeline-item:nth-child(5) .timeline-status",
    "FUTURE GOAL", "هدف مستقبلي"],

    ["#roadmap .timeline-item:nth-child(5) h3",
    "Cybersecurity Professional",
    "متخصصة في الأمن السيبراني"],

    ["#roadmap .timeline-item:nth-child(5) .timeline-card p",
    "Building a career in cybersecurity, contributing to secure digital systems, and continuously expanding my expertise.",
    "بناء مسيرة مهنية في الأمن السيبراني، والمساهمة في حماية الأنظمة الرقمية، وتطوير خبراتي باستمرار."],



    // Technical Skills Section

    ["#skills .section-heading p",
    "05 / TECHNICAL KNOWLEDGE",
    "05 / المعرفة التقنية"],

    ["#skills .section-heading h2",
    "Technical <span>Skills</span>",
    "مهاراتي <span>التقنية</span>"],

    // Cybersecurity

    ["#skills .skill-card:nth-child(1) h3",
    "Cybersecurity", "الأمن السيبراني"],

    ["#skills .skill-card:nth-child(1) span:nth-of-type(1)",
    "Security Fundamentals", "أساسيات الأمن السيبراني"],

    ["#skills .skill-card:nth-child(1) span:nth-of-type(2)",
    "Threat Analysis", "تحليل التهديدات"],

    ["#skills .skill-card:nth-child(1) span:nth-of-type(3)",
    "Network Security", "أمن الشبكات"],

    // Networking

    ["#skills .skill-card:nth-child(2) h3",
    "Networking", "الشبكات"],

    ["#skills .skill-card:nth-child(2) span:nth-of-type(2)",
    "Subnetting", "تقسيم الشبكات الفرعية"],

    ["#skills .skill-card:nth-child(2) span:nth-of-type(3)",
    "Routing & Switching", "التوجيه والتبديل"],

    // Programming

    ["#skills .skill-card:nth-child(3) h3",
    "Programming", "البرمجة"],

    // Artificial Intelligence

    ["#skills .skill-card:nth-child(4) h3",
    "Artificial Intelligence", "الذكاء الاصطناعي"],

    ["#skills .skill-card:nth-child(4) span:nth-of-type(1)",
    "AI Fundamentals", "أساسيات الذكاء الاصطناعي"],

    ["#skills .skill-card:nth-child(4) span:nth-of-type(2)",
    "Machine Learning Concepts", "مفاهيم تعلم الآلة"],

    ["#skills .skill-card:nth-child(4) span:nth-of-type(3)",
    "Generative AI", "الذكاء الاصطناعي التوليدي"],

    // Tools & Technologies

    ["#tools .section-heading p",
    "06 / MY TOOLKIT", "06 / أدواتي التقنية"],

    ["#tools .section-heading h2",
    "Tools & <span>Technologies</span>",
    "الأدوات <span>والتقنيات</span>"],



    // Certifications Section

    ["#certifications .section-heading p",
    "03 / ACHIEVEMENTS", "03 / الإنجازات"],

    ["#certifications .section-heading h2",
    "My <span>Certifications</span>",
    "شهاداتي <span>التدريبية</span>"],

    // Achievement Statistics

    [".stat-card:nth-child(1) p",
    "Certificates", "شهادات"],

    [".stat-card:nth-child(2) p",
    "Training Hours", "ساعات تدريبية"],

    [".stat-card:nth-child(3) p",
    "Projects", "مشاريع"],

    // Certificate 01

    ["#certifications .credential-card:nth-child(1) .credential-status",
    "COMPLETED · 30 HOURS", "مكتملة · 30 ساعة"],

    ["#certifications .credential-card:nth-child(1) .credential-issuer",
    "Advanced Summit Training Center",
    "مركز القمة المتقدمة للتدريب"],

    ["#certifications .credential-card:nth-child(1) .credential-description",
    "Cybersecurity analyst fundamentals, security monitoring, threat detection, and vulnerability management.",
    "أساسيات تحليل الأمن السيبراني، والمراقبة الأمنية، واكتشاف التهديدات، وإدارة الثغرات الأمنية."],

    // Certificate 02

    ["#certifications .credential-card:nth-child(2) h3",
    "Ethical Hacking", "الاختراق الأخلاقي"],

    ["#certifications .credential-card:nth-child(2) .credential-status",
    "COMPLETED · 10 HOURS", "مكتملة · 10 ساعات"],

    ["#certifications .credential-card:nth-child(2) .credential-issuer",
    "Academy of Learning", "أكاديمية التعلم"],

    ["#certifications .credential-card:nth-child(2) .credential-description",
    "Introduction to ethical hacking, security testing, and cybersecurity concepts.",
    "مقدمة في الاختراق الأخلاقي، والاختبارات الأمنية، ومفاهيم الأمن السيبراني."],

    // Certificate 03

    ["#certifications .credential-card:nth-child(3) h3",
    "Cybersecurity Awareness", "التوعية بالأمن السيبراني"],

    ["#certifications .credential-card:nth-child(3) .credential-status",
    "COMPLETED · 3 HOURS", "مكتملة · 3 ساعات"],

    ["#certifications .credential-card:nth-child(3) .credential-issuer",
    "Academy of Learning", "أكاديمية التعلم"],

    ["#certifications .credential-card:nth-child(3) .credential-description",
    "Cybersecurity awareness, digital safety, common threats, and security best practices.",
    "التوعية بالأمن السيبراني، والسلامة الرقمية، والتهديدات الشائعة، وأفضل الممارسات الأمنية."],

    // Certificate 04

    ["#certifications .credential-card:nth-child(4) .credential-status",
    "COMPLETED", "مكتملة"],

    ["#certifications .credential-card:nth-child(4) .credential-issuer",
    "Satr Platform", "منصة سطر"],

    ["#certifications .credential-card:nth-child(4) .credential-description",
    "Python programming fundamentals, variables, data types, and basic logic.",
    "أساسيات البرمجة بلغة بايثون، والمتغيرات، وأنواع البيانات، والمنطق البرمجي."],

    // Certificate 05

    ["#certifications .credential-card:nth-child(5) h3",
    "Introduction to Cybersecurity", "مقدمة في الأمن السيبراني"],

    ["#certifications .credential-card:nth-child(5) .credential-status",
    "COMPLETED", "مكتملة"],

    ["#certifications .credential-card:nth-child(5) .credential-issuer",
    "Satr Platform", "منصة سطر"],

    ["#certifications .credential-card:nth-child(5) .credential-description",
    "Introduction to cybersecurity principles, digital threats, and information protection.",
    "مقدمة في مبادئ الأمن السيبراني، والتهديدات الرقمية، وحماية المعلومات."],

    // Courses Section

    ["#courses .section-heading p",
    "04 / CONTINUOUS LEARNING", "04 / التعلم المستمر"],

    ["#courses .section-heading h2",
    "My <span>Courses</span>", "دوراتي <span>التدريبية</span>"],

    ["#courses .credential-card:nth-child(1) h3",
    "Artificial Intelligence", "الذكاء الاصطناعي"],

    ["#courses .credential-card:nth-child(1) .credential-status",
    "LEARNING", "قيد التعلم"],

    ["#courses .credential-card:nth-child(1) .credential-issuer",
    "Modern AI Fundamentals", "أساسيات الذكاء الاصطناعي الحديث"],

    ["#courses .credential-card:nth-child(1) .credential-description",
    "Machine learning, generative AI, foundation models, and AI applications.",
    "تعلم الآلة، والذكاء الاصطناعي التوليدي، والنماذج التأسيسية، وتطبيقات الذكاء الاصطناعي."],

    ["#courses .credential-card:nth-child(2) h3",
    "Python Programming", "البرمجة بلغة بايثون"],

    ["#courses .credential-card:nth-child(2) .credential-status",
    "LEARNING", "قيد التعلم"],

    ["#courses .credential-card:nth-child(2) .credential-issuer",
    "Programming Fundamentals", "أساسيات البرمجة"],

    ["#courses .credential-card:nth-child(2) .credential-description",
    "Python syntax, data structures, functions, and problem solving.",
    "قواعد كتابة أكواد بايثون، وهياكل البيانات، والدوال، وحل المشكلات."],



    // Projects Section

    [
        "#projects .section-heading p",
        "02 / MY WORK",
        "02 / أعمالي"
    ],

    [
        "#projects .section-heading h2",
        "Featured <span>Projects</span>",
        "أبرز <span>مشاريعي</span>"
    ],

    // SOC Sentinel Lab

    [
        "#projects .project-card:nth-of-type(1) .project-number",
        "FEATURED PROJECT",
        "مشروع مميز"
    ],

    [
        "#projects .project-card:nth-of-type(1) .project-category",
        "Cybersecurity & SIEM Monitoring",
        "الأمن السيبراني والمراقبة الأمنية"
    ],

    [
        "#projects .project-card:nth-of-type(1) .project-description:nth-of-type(2)",
        "A hands-on virtual Security Operations Center lab built using Wazuh and VirtualBox to practice endpoint monitoring, log analysis, detection engineering, and alert investigation.",
        "مختبر افتراضي عملي لمركز العمليات الأمنية (SOC)، تم تطويره باستخدام Wazuh وVirtualBox للتدرب على مراقبة الأجهزة، وتحليل السجلات، وهندسة الكشف، والتحقيق في التنبيهات الأمنية."
    ],

    [
        "#projects .project-card:nth-of-type(1) .project-description:nth-of-type(3)",
        "Successfully implemented four detection scenarios: failed Windows logons, file integrity monitoring, port scans, and suspicious PowerShell activity.",
        "تم تنفيذ أربعة سيناريوهات للكشف الأمني بنجاح: محاولات تسجيل الدخول الفاشلة، ومراقبة سلامة الملفات، وفحص المنافذ، وأنشطة PowerShell المشبوهة."
    ],

    [
        "#projects .project-card:nth-of-type(1) .project-link",
        "View Project on GitHub ↗",
        "عرض المشروع على GitHub ↗"
    ],

    // Bloom Project

    [
        "#projects .project-card:nth-of-type(2) .project-number",
        "PROJECT / 01",
        "المشروع / 01"
    ],

    [
        "#projects .project-card:nth-of-type(2) .project-category",
        "Productivity & Application Development",
        "الإنتاجية وتطوير التطبيقات"
    ],

    [
        "#projects .project-card:nth-of-type(2) .project-description",
        "A productivity application designed to organize daily tasks, manage goals, and create a more structured daily routine through a clean and intuitive interface.",
        "تطبيق إنتاجية مصمم لتنظيم المهام اليومية وإدارة الأهداف وبناء روتين يومي أكثر تنظيمًا، من خلال واجهة بسيطة وسهلة الاستخدام."
    ],

    [
        "#projects .project-card:nth-of-type(2) .project-link",
        "Project Details — Coming Soon",
        "تفاصيل المشروع — قريبًا"
    ],

    // Network Infrastructure Lab

    [
        "#projects .project-card:nth-of-type(3) .project-number",
        "PROJECT / 02",
        "المشروع / 02"
    ],

    [
        "#projects .project-card:nth-of-type(3) .project-category",
        "Networking & Cybersecurity",
        "الشبكات والأمن السيبراني"
    ],

    [
        "#projects .project-card:nth-of-type(3) .project-description",
        "A practical networking project focused on designing network topologies, configuring routers, and establishing connectivity using Cisco Packet Tracer.",
        "مشروع عملي يركز على تصميم البنية التحتية للشبكات، وإعداد أجهزة التوجيه، وتحقيق الاتصال بين الأجهزة باستخدام Cisco Packet Tracer."
    ],

    [
        "#projects .project-card:nth-of-type(3) .project-link",
        "Project Details — Coming Soon",
        "تفاصيل المشروع — قريبًا"
    ],



    // About Me Section

    [
        "#about .section-heading p",
        "01 / ABOUT ME",
        "01 / نبذة عني"
    ],

    [
        "#about .section-heading h2",
        "Who<span>ami</span>",
        "من <span>أنا؟</span>"
    ],

    [
        "#about .output:nth-of-type(2)",
        "Aseel",
        "أسيل"
    ],

    [
        "#about .output:nth-of-type(4)",
        "I'm a cybersecurity student passionate about network security, artificial intelligence, and software development.",
        "طالبة أمن سيبراني، شغوفة بأمن الشبكات والذكاء الاصطناعي وتطوير البرمجيات."
    ],

    [
        "#about .output:nth-of-type(5)",
        "I enjoy exploring new technologies, building practical projects, and understanding how digital systems can be secured.",
        "أستمتع باستكشاف التقنيات الحديثة، وبناء المشاريع العملية، وفهم آليات حماية الأنظمة الرقمية."
    ],

    [
        "#about .output:nth-of-type(7)",
        "[ Cybersecurity, Networking, AI, Python ]",
        "[ الأمن السيبراني، الشبكات، الذكاء الاصطناعي، بايثون ]"
    ],

    [
        "#about .status-text",
        "● Learning. Building. Evolving.",
        "● أتعلم. أبني. أتطور."
    ],



    [".navbar nav a[href='#home']", "Home", "الرئيسية"],
    [".navbar nav a[href='#about']", "About", "نبذة عني"],
    [".navbar nav a[href='#projects']", "Projects", "مشاريعي"],
    [".navbar nav a[href='#certifications']", "Certifications", "الشهادات"],
    [".navbar nav a[href='#courses']", "Courses", "الدورات"],
    [".navbar nav a[href='#skills']", "Skills", "المهارات"],
    [".navbar nav a[href='#tools']", "Tools", "الأدوات"],
    [".navbar nav a[href='#roadmap']", "Roadmap", "مسيرتي"],
    [".navbar nav a[href='#contact']", "Contact", "تواصل معي"],

    [
        ".hero-content .subtitle",
        "WELCOME TO MY PORTFOLIO",
        "مرحبًا بكم في ملف أعمالي"
    ],

    [
        ".hero-content h1",
        "Hello, I'm <span>Aseel.</span>",
        "مرحبًا، أنا <span>أسيل.</span>"
    ],

    [
        ".hero-content h2",
        "Cybersecurity Student",
        "طالبة أمن سيبراني"
    ],

    [
        ".hero-content .description",
        "Passionate about cybersecurity, artificial intelligence, and software development. Exploring technology and building a secure digital future.",
        "شغوفة بالأمن السيبراني والذكاء الاصطناعي وتطوير البرمجيات. أسعى لاستكشاف التقنية والمساهمة في بناء مستقبل رقمي آمن."
    ],

    [
        ".hero-buttons .primary-btn",
        "Explore My Work",
        "استكشف أعمالي"
    ],

    [
        ".hero-buttons .secondary-btn",
        "Contact Me",
        "تواصل معي"
    ]

];

function translatePortfolio(language) {

    portfolioTranslations.forEach(([selector, en, ar]) => {

        const element = document.querySelector(selector);

        if (element) {
            element.innerHTML = language === "ar" ? ar : en;
        }

    });

}

function applyLanguage(language) {

    currentLanguage = language;
    translatePortfolio(language);

    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

    languageToggle.textContent =
        language === "ar" ? "EN" : "AR";

    languageToggle.setAttribute(
        "aria-label",
        language === "ar"
            ? "Switch to English"
            : "التبديل إلى العربية"
    );

    localStorage.setItem("portfolio-language", language);

    // Switch Resume Language

    const resumeLink = document.getElementById("resume-download");

    if (resumeLink) {

        resumeLink.href = language === "ar"
            ? "assets/resume-ar.pdf"
            : "assets/resume-en.pdf";

        resumeLink.download = language === "ar"
            ? "Aseel-Resume-AR.pdf"
            : "Aseel-Resume-EN.pdf";
    }
}

languageToggle.addEventListener("click", () => {

    applyLanguage(
        currentLanguage === "en" ? "ar" : "en"
    );

});

applyLanguage(currentLanguage);
