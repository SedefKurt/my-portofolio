
/* =========================================
   SEDEF WEB - JAVASCRIPT
   Language switcher + automatic footer year
========================================= */

// 1. AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 2. WEBSITE TRANSLATIONS
const translations = {
    el: {
        pageTitle: "Sedef Web | Κατασκευή Ιστοσελίδων για Επιχειρήσεις",
        pageDescription: "Η Sedef Web δημιουργεί σύγχρονες και responsive ιστοσελίδες για επιχειρήσεις και επαγγελματίες στην Ξάνθη, την Ελλάδα και εξ αποστάσεως.",
        nav: ["Υπηρεσίες", "Έργα", "Σχετικά", "Επικοινωνία"],
        headerButton: "Κλείσε δωρεάν ραντεβού ↗",
        heroSubtitle: "WEB DESIGN & DEVELOPMENT · GREECE",
        heroTitle: 'Η ιστοσελίδα που χρειάζεται <span>η επιχείρησή σου.</span>',
        heroText: "Δημιουργώ σύγχρονες, κομψές και εύχρηστες ιστοσελίδες για επιχειρήσεις και επαγγελματίες που θέλουν να ξεχωρίζουν στον ψηφιακό κόσμο.",
        heroButtons: ["Ξεκίνα το project σου ↗", "Δες τα έργα μου"],
        servicesSubtitle: "ΤΙ ΜΠΟΡΩ ΝΑ ΔΗΜΙΟΥΡΓΗΣΩ",
        servicesTitle: "Υπηρεσίες για την επιχείρησή σου",
        servicesIntro: "Κάθε επιχείρηση έχει διαφορετικές ανάγκες. Μαζί μπορούμε να βρούμε την κατάλληλη λύση για τη δική σου online παρουσία.",
        services: [
            ["Επαγγελματική ιστοσελίδα", "Παρουσίασε την επιχείρησή σου, τις υπηρεσίες σου και τα στοιχεία επικοινωνίας σου με μια σύγχρονη και επαγγελματική ιστοσελίδα."],
            ["Ηλεκτρονικό κατάστημα", "Παρουσίασε τα προϊόντα σου online και δώσε στους πελάτες σου τη δυνατότητα να τα ανακαλύπτουν εύκολα."],
            ["Ιστοσελίδα με κρατήσεις", "Διευκόλυνε τους πελάτες σου να ενημερώνονται για τις υπηρεσίες σου και να ζητούν ή να προγραμματίζουν ραντεβού."]
        ],
        projectsSubtitle: "ΕΠΙΛΕΓΜΕΝΑ ΕΡΓΑ",
        projectsTitle: "Τα έργα μου",
        projectsIntro: "Μερικά από τα projects που έχω δημιουργήσει, συνδυάζοντας σύγχρονο σχεδιασμό και λειτουργικότητα.",
        hairTitle: "Luxury Hair Salon Website",
        hairDescription: "Μια σύγχρονη και responsive ιστοσελίδα για κομμωτήριο, με έμφαση στην αισθητική, την παρουσίαση υπηρεσιών και την εύκολη πλοήγηση.",
        bookingTitle: "Booking System",
        bookingDescription: "Ένα σύστημα κρατήσεων για την οργάνωση ραντεβού, με backend βασισμένο σε Node.js και Express και responsive περιβάλλον χρήσης.",
        liveDemo: "Live Demo ↗",
        viewProject: "Προβολή Project ↗",
        github: "GitHub ↗",
        startSubtitle: "ΑΣ ΣΥΝΕΡΓΑΣΤΟΥΜΕ",
        startTitle: 'Ας δημιουργήσουμε <span>την ιστοσελίδα σου.</span>',
        startParagraphs: [
            "Έχεις επιχείρηση και θέλεις να αποκτήσεις τη δική σου ιστοσελίδα; Η διαδικασία μπορεί να είναι απλή.",
            "Πες μου τι χρειάζεσαι και θα συζητήσουμε μαζί την καλύτερη λύση για εσένα. Δεν χρειάζεται να γνωρίζεις τεχνικούς όρους."
        ],
        appointment: "Κλείσε δωρεάν ραντεβού ↗",
        quote: "Ζήτησε προσφορά",
        aboutSubtitle: "ΣΧΕΤΙΚΑ ΜΕ ΕΜΕΝΑ",
        aboutTitle: "Γεια, είμαι η Sedef.",
        aboutParagraphs: [
            "Ασχολούμαι με τον σχεδιασμό και την ανάπτυξη ιστοσελίδων, με στόχο να δημιουργώ ψηφιακές εμπειρίες που είναι όμορφες, λειτουργικές και εύκολες στη χρήση.",
            "Συνεργάζομαι με επιχειρήσεις και επαγγελματίες στην Ελλάδα και εξ αποστάσεως, δημιουργώντας ιστοσελίδες προσαρμοσμένες στις ανάγκες κάθε project."
        ],
        skillsSubtitle: "ΟΙ ΤΕΧΝΟΛΟΓΙΕΣ ΜΟΥ",
        skillsTitle: "Τεχνολογίες",
        contactSubtitle: "ΕΠΙΚΟΙΝΩΝΗΣΕ",
        contactTitle: "Ας μιλήσουμε για την ιδέα σου.",
        contactIntro: "Έχεις απορίες ή θέλεις να συζητήσουμε για μια νέα ιστοσελίδα; Θα χαρώ να επικοινωνήσεις μαζί μου.",
        emailLabel: "Email:",
        githubLabel: "GitHub:",
        footer: "Sedef Web. Με επιφύλαξη παντός δικαιώματος.",
        backToTop: "Επιστροφή στην κορυφή ↑",
        languageButton: "EN",
        languageLabel: "Αλλαγή γλώσσας σε Αγγλικά"
    },

    en: {
        pageTitle: "Sedef Web | Website Design & Development for Businesses",
        pageDescription: "Sedef Web creates modern, responsive websites for businesses and professionals in Greece and remotely.",
        nav: ["Services", "Projects", "About", "Contact"],
        headerButton: "Book a free consultation ↗",
        heroSubtitle: "WEB DESIGN & DEVELOPMENT · GREECE",
        heroTitle: 'The website your <span>business deserves.</span>',
        heroText: "I create modern, elegant and user-friendly websites for businesses and professionals who want to stand out in the digital world.",
        heroButtons: ["Start your project ↗", "View my work"],
        servicesSubtitle: "WHAT I CAN CREATE",
        servicesTitle: "Services for your business",
        servicesIntro: "Every business has different needs. Together, we can find the right solution for your online presence.",
        services: [
            ["Professional website", "Showcase your business, services and contact information with a modern and professional website."],
            ["Online store", "Present your products online and give your customers the opportunity to discover them easily."],
            ["Booking website", "Make it easier for your customers to explore your services and request or schedule appointments."]
        ],
        projectsSubtitle: "SELECTED WORK",
        projectsTitle: "My projects",
        projectsIntro: "Some of the projects I have created, combining modern design and functionality.",
        hairTitle: "Luxury Hair Salon Website",
        hairDescription: "A modern and responsive website for a hair salon, focusing on aesthetics, service presentation and easy navigation.",
        bookingTitle: "Booking System",
        bookingDescription: "An appointment booking system with a backend built using Node.js and Express and a responsive user interface.",
        liveDemo: "Live Demo ↗",
        viewProject: "View project ↗",
        github: "GitHub ↗",
        startSubtitle: "LET'S WORK TOGETHER",
        startTitle: "Let's create <span>your website.</span>",
        startParagraphs: [
            "Do you have a business and want your own website? The process can be simple.",
            "Tell me what you need and we will discuss the best solution for you. You don't need to know technical terms."
        ],
        appointment: "Book a free consultation ↗",
        quote: "Request a quote",
        aboutSubtitle: "ABOUT ME",
        aboutTitle: "Hello, I'm Sedef.",
        aboutParagraphs: [
            "I work in website design and development, aiming to create digital experiences that are beautiful, functional and easy to use.",
            "I work with businesses and professionals in Greece and remotely, creating websites tailored to the needs of each project."
        ],
        skillsSubtitle: "MY TECHNOLOGIES",
        skillsTitle: "Technologies",
        contactSubtitle: "GET IN TOUCH",
        contactTitle: "Let's talk about your idea.",
        contactIntro: "Have questions or want to discuss a new website? I would be happy to hear from you.",
        emailLabel: "Email:",
        githubLabel: "GitHub:",
        footer: "Sedef Web. All rights reserved.",
        backToTop: "Back to top ↑",
        languageButton: "GR",
        languageLabel: "Switch language to Greek"
    }
};

// 3. ELEMENT REFERENCES
const languageButton = document.querySelector("[data-language-toggle]");
const navLinks = document.querySelectorAll(".main-nav a");
const heroSection = document.querySelector(".hero");
const servicesSection = document.querySelector("#services");
const projectsSection = document.querySelector("#projects");
const startSection = document.querySelector("#start-project");
const aboutSection = document.querySelector("#about");
const skillsSection = document.querySelector("#skills");
const contactSection = document.querySelector("#contact");
const footer = document.querySelector(".site-footer");

let currentLanguage = "el";

// 4. CHANGE WEBSITE LANGUAGE
function changeLanguage(language) {
    const t = translations[language];

    if (!t) return;

    currentLanguage = language;
    document.documentElement.lang = language;
    document.title = t.pageTitle;

    const descriptionMeta = document.querySelector('meta[name="description"]');

    if (descriptionMeta) {
        descriptionMeta.setAttribute("content", t.pageDescription);
    }

    // Header and navigation
    navLinks.forEach((link, index) => {
        if (t.nav[index]) {
            link.textContent = t.nav[index];
        }
    });

    const headerCta = document.querySelector(".header-cta");

    if (headerCta) {
        headerCta.textContent = t.headerButton;
    }

    // Hero
    if (heroSection) {
        const subtitle = heroSection.querySelector(".subtitle");
        const title = heroSection.querySelector("h1");
        const text = heroSection.querySelector(".hero-text");
        const buttons = heroSection.querySelectorAll(".hero-actions .btn");

        if (subtitle) subtitle.textContent = t.heroSubtitle;
        if (title) title.innerHTML = t.heroTitle;
        if (text) text.textContent = t.heroText;

        buttons.forEach((button, index) => {
            if (t.heroButtons[index]) {
                button.textContent = t.heroButtons[index];
            }
        });
    }

    // Services
    if (servicesSection) {
        const subtitle = servicesSection.querySelector(":scope > .subtitle");
        const title = servicesSection.querySelector(":scope > h2");
        const intro = servicesSection.querySelector(":scope > p:not(.subtitle)");

        if (subtitle) subtitle.textContent = t.servicesSubtitle;
        if (title) title.textContent = t.servicesTitle;
        if (intro) intro.textContent = t.servicesIntro;

        servicesSection.querySelectorAll(".service-card").forEach((card, index) => {
            const service = t.services[index];

            if (!service) return;

            const cardTitle = card.querySelector("h3");
            const cardText = card.querySelector("p");

            if (cardTitle) cardTitle.textContent = service[0];
            if (cardText) cardText.textContent = service[1];
        });
    }

    // Projects
    if (projectsSection) {
        const subtitle = projectsSection.querySelector(":scope > .subtitle");
        const title = projectsSection.querySelector(":scope > h2");
        const intro = projectsSection.querySelector(":scope > p:not(.subtitle)");

        if (subtitle) subtitle.textContent = t.projectsSubtitle;
        if (title) title.textContent = t.projectsTitle;
        if (intro) intro.textContent = t.projectsIntro;

        const projectCards = projectsSection.querySelectorAll(":scope > .project-card");

        if (projectCards[0]) {
            const card = projectCards[0];
            const cardTitle = card.querySelector("h3");
            const cardText = card.querySelector(".project-content > p:not(.tech)");
            const buttons = card.querySelectorAll(".buttons a");

            if (cardTitle) cardTitle.textContent = t.hairTitle;
            if (cardText) cardText.textContent = t.hairDescription;
            if (buttons[0]) buttons[0].textContent = t.liveDemo;
            if (buttons[1]) buttons[1].textContent = t.github;
        }

        if (projectCards[1]) {
            const card = projectCards[1];
            const cardTitle = card.querySelector("h3");
            const cardText = card.querySelector(".project-content > p:not(.tech)");
            const buttons = card.querySelectorAll(".buttons a");

            if (cardTitle) cardTitle.textContent = t.bookingTitle;
            if (cardText) cardText.textContent = t.bookingDescription;
            if (buttons[0]) buttons[0].textContent = t.viewProject;
            if (buttons[1]) buttons[1].textContent = t.github;
        }
    }

    // Start a project
    if (startSection) {
        const subtitle = startSection.querySelector(":scope > .subtitle");
        const title = startSection.querySelector(":scope > h2");
        const paragraphs = startSection.querySelectorAll(":scope > p:not(.subtitle)");
        const buttons = startSection.querySelectorAll(".start-project-actions a");

        if (subtitle) subtitle.textContent = t.startSubtitle;
        if (title) title.innerHTML = t.startTitle;
        if (paragraphs[0]) paragraphs[0].textContent = t.startParagraphs[0];
        if (paragraphs[1]) paragraphs[1].textContent = t.startParagraphs[1];
        if (buttons[0]) buttons[0].textContent = t.appointment;
        if (buttons[1]) buttons[1].textContent = t.quote;
    }

    // About
    if (aboutSection) {
        const subtitle = aboutSection.querySelector(".subtitle");
        const title = aboutSection.querySelector("h2");
        const paragraphs = aboutSection.querySelectorAll("p:not(.subtitle)");

        if (subtitle) subtitle.textContent = t.aboutSubtitle;
        if (title) title.textContent = t.aboutTitle;
        if (paragraphs[0]) paragraphs[0].textContent = t.aboutParagraphs[0];
        if (paragraphs[1]) paragraphs[1].textContent = t.aboutParagraphs[1];
    }

    // Skills
    if (skillsSection) {
        const subtitle = skillsSection.querySelector(".subtitle");
        const title = skillsSection.querySelector("h2");

        if (subtitle) subtitle.textContent = t.skillsSubtitle;
        if (title) title.textContent = t.skillsTitle;
    }

    // Contact
    if (contactSection) {
        const subtitle = contactSection.querySelector(".subtitle");
        const title = contactSection.querySelector("h2");
        const paragraphs = contactSection.querySelectorAll(":scope > p");

        if (subtitle) subtitle.textContent = t.contactSubtitle;
        if (title) title.textContent = t.contactTitle;
        if (paragraphs[0]) paragraphs[0].textContent = t.contactIntro;

        if (paragraphs[1] && paragraphs[1].firstChild) {
            paragraphs[1].firstChild.textContent = `\n        ${t.emailLabel} `;
        }

        if (paragraphs[2] && paragraphs[2].firstChild) {
            paragraphs[2].firstChild.textContent = `\n        ${t.githubLabel}\n        `;
        }
    }

    // Footer
    if (footer) {
        const footerText = footer.querySelector("p");
        const backToTop = footer.querySelector("a");

        if (footerText) {
            footerText.innerHTML = `© <span id="current-year">${new Date().getFullYear()}</span> ${t.footer}`;
        }

        if (backToTop) {
            backToTop.textContent = t.backToTop;
        }
    }

    // Language button
    if (languageButton) {
        languageButton.textContent = t.languageButton;
        languageButton.setAttribute("aria-label", t.languageLabel);
    }
}

// 5. LANGUAGE BUTTON EVENT
if (languageButton) {
    languageButton.addEventListener("click", () => {
        const nextLanguage = currentLanguage === "el" ? "en" : "el";
        changeLanguage(nextLanguage);
        updateBookingFormLanguage(nextLanguage);
    });
}

// 6. INITIAL LANGUAGE
changeLanguage("el");

// 7. BOOKING FORM TRANSLATIONS
const bookingTranslations = {
    el: {
        title: "Κλείσε το δωρεάν ραντεβού σου",
        intro: "Συμπλήρωσε τα στοιχεία σου και την ημέρα και ώρα που σε εξυπηρετεί. Θα επικοινωνήσω μαζί σου για επιβεβαίωση.",
        labels: [
            "Ονοματεπώνυμο", "Email", "Τηλέφωνο", "Όνομα επιχείρησης",
            "Τι είδους ιστοσελίδα χρειάζεσαι;", "Προτιμώμενη ημερομηνία",
            "Προτιμώμενη ώρα", "Πες μου λίγα περισσότερα για το project σου"
        ],
        consent: "Συμφωνώ να χρησιμοποιηθούν τα στοιχεία μου για την επικοινωνία σχετικά με το αίτημά μου.",
        button: "Αποστολή αιτήματος ραντεβού",
        note: "Το ραντεβού δεν οριστικοποιείται μέχρι να λάβεις επιβεβαίωση.",
        options: {
            "": "Επίλεξε μία επιλογή",
            website: "Επαγγελματική ιστοσελίδα",
            ecommerce: "Ηλεκτρονικό κατάστημα",
            booking: "Ιστοσελίδα με κρατήσεις",
            other: "Κάτι άλλο"
        }
    },
    en: {
        title: "Book your free consultation",
        intro: "Fill in your details and your preferred date and time. I will contact you to confirm the appointment.",
        labels: [
            "Full name", "Email", "Phone", "Business name",
            "What type of website do you need?", "Preferred date",
            "Preferred time", "Tell me a little more about your project"
        ],
        consent: "I agree to have my details used to contact me about my request.",
        button: "Send appointment request",
        note: "Your appointment is not confirmed until you receive a confirmation.",
        options: {
            "": "Choose an option",
            website: "Professional website",
            ecommerce: "Online store",
            booking: "Booking website",
            other: "Something else"
        }
    }
};

// 8. UPDATE THE BOOKING FORM LANGUAGE
function updateBookingFormLanguage(language) {
    const form = document.querySelector("[data-booking-form]");
    if (!form) return;

    const t = bookingTranslations[language];
    if (!t) return;

    const wrapper = form.closest(".booking-form-wrapper");

    if (wrapper) {
        const heading = wrapper.querySelector("h2");
        const intro = wrapper.querySelector(":scope > p");
        const note = wrapper.querySelector(".form-note, [data-booking-note]");

        if (heading) heading.textContent = t.title;
        if (intro) intro.textContent = t.intro;
        if (note) note.textContent = t.note;
    }

    const labels = form.querySelectorAll(".form-group label");
    labels.forEach((label, index) => {
        if (t.labels[index]) label.textContent = t.labels[index];
    });

    const consentLabel = form.querySelector(".form-consent");
    if (consentLabel) {
        const textNode = Array.from(consentLabel.childNodes).find(
            node => node.nodeType === Node.TEXT_NODE
        );
        if (textNode) textNode.textContent = " " + t.consent;
    }

    const submitButton = form.querySelector(
        'button[type="submit"], input[type="submit"]'
    );

    if (submitButton) {
        if (submitButton.tagName === "INPUT") {
            submitButton.value = t.button;
        } else {
            submitButton.textContent = t.button;
        }
    }

    const select = form.querySelector("select");
    if (select) {
        Array.from(select.options).forEach(option => {
            if (Object.prototype.hasOwnProperty.call(t.options, option.value)) {
                option.textContent = t.options[option.value];
            }
        });
    }
}

// 9. PREVENT SELECTING A DATE IN THE PAST
const appointmentDate = document.querySelector(
    '#appointment-form input[type="date"]'
);

if (appointmentDate) {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    appointmentDate.min = localDate;
}

// Apply Greek to the booking form when the page first opens.
updateBookingFormLanguage("el");

console.log("Sedef Web website and booking form are ready!");
