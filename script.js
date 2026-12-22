/* ============================================================
   PORTFOLIO VICTOIRE — script.js
   ============================================================ */

/* ------------------------------------------------------------
   1. MENU MOBILE
   ------------------------------------------------------------ */
const nav = document.getElementById("nav");
const menu = document.getElementById("menu");

menu.addEventListener("click", () => {
  nav.classList.toggle("open");
  menu.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(a =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.textContent = "☰";
  })
);

/* ------------------------------------------------------------
   2. THÈME (dark / light)
   - Récupère le choix sauvegardé
   - Sinon, suit la préférence système (prefers-color-scheme)
   ------------------------------------------------------------ */
const theme = document.getElementById("theme");
const savedTheme = localStorage.getItem("theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

if (savedTheme === "light" || (!savedTheme && prefersLight)) {
  document.body.classList.add("light");
  theme.textContent = "☀";
}

theme.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  localStorage.setItem("theme", light ? "light" : "dark");
  theme.textContent = light ? "☀" : "☾";
});

/* ------------------------------------------------------------
   3. ANNÉE DYNAMIQUE DANS LE FOOTER
   ------------------------------------------------------------ */
document.getElementById("year").textContent = new Date().getFullYear();

/* ------------------------------------------------------------
   4. ANIMATIONS AU SCROLL (IntersectionObserver)
   Ajoute la classe .visible quand une .reveal entre à l'écran
   ------------------------------------------------------------ */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  // Fallback si le navigateur ne supporte pas IntersectionObserver
  revealElements.forEach((el) => el.classList.add("visible"));
}

/* ------------------------------------------------------------
   5. FORMULAIRE DE CONTACT avec EmailJS
   ------------------------------------------------------------
   CONFIGURATION (à faire une seule fois) :
   1. Créer un compte gratuit sur https://www.emailjs.com/
   2. Ajouter un service email (Gmail, Outlook, etc.)
   3. Créer un template avec les variables {{name}}, {{email}}, {{message}}
   4. Remplacer les 3 valeurs ci-dessous par les tiennes.
   ------------------------------------------------------------ */
const EMAILJS_PUBLIC_KEY  = "TON_PUBLIC_KEY";
const EMAILJS_SERVICE_ID  = "TON_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "TON_TEMPLATE_ID";

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

// On initialise EmailJS seulement si la clé a été remplacée
const emailjsConfigured =
  EMAILJS_PUBLIC_KEY !== "TON_PUBLIC_KEY" &&
  typeof emailjs !== "undefined";

if (emailjsConfigured) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // --- Mode démo si EmailJS n'est pas encore configuré ---
  if (!emailjsConfigured) {
    status.textContent = `Merci ${name} ! (Mode démo — configure EmailJS pour un envoi réel.)`;
    status.style.color = "#facc15";
    form.reset();
    return;
  }

  // --- Envoi réel ---
  try {
    status.textContent = "Envoi en cours...";
    status.style.color = "";

    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      name,
      email,
      message,
    });

    status.textContent = `Merci ${name} ! Votre message a bien été envoyé. ✅`;
    status.style.color = "#4ade80";
    form.reset();
  } catch (err) {
    console.error("Erreur EmailJS :", err);
    status.textContent = "Oups, une erreur est survenue. Réessayez plus tard.";
    status.style.color = "#f87171";
  }
});