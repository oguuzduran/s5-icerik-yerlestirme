import { siteContent } from "./content.js";

// --- LOGO ---
document.querySelector("#logo-img").src = siteContent.images["logo-img"];

// --- NAV LİNKLERİ ---
const navLinks = document.querySelectorAll("nav a");
navLinks.forEach((link, i) => {
  link.textContent = siteContent.nav[`nav-item-${i + 1}`];
  link.classList.add("italic");
});

// --- CTA BÖLÜMÜ ---
document.querySelector(".cta-text h1").textContent = siteContent.cta.h1;
document.querySelector(".cta-text button").textContent = siteContent.cta.button;
document.querySelector("#cta-img").src = siteContent.images["cta-img"];

// --- TOP CONTENT (2 kutu) ---
const topHeadings = document.querySelectorAll(".top-content .text-content h4");
const topParagraphs = document.querySelectorAll(".top-content .text-content p");

topHeadings[0].textContent = siteContent["top-content"]["left-h4"];
topHeadings[1].textContent = siteContent["top-content"]["right-h4"];
topParagraphs[0].textContent = siteContent["top-content"]["left-content"];
topParagraphs[1].textContent = siteContent["top-content"]["right-content"];

// --- MIDDLE IMG ---
document.querySelector("#middle-img").src = siteContent.images["accent-img"];

// --- BOTTOM CONTENT (3 kutu) ---
const bottomHeadings = document.querySelectorAll(
  ".bottom-content .text-content h4",
);
const bottomParagraphs = document.querySelectorAll(
  ".bottom-content .text-content p",
);

bottomHeadings[0].textContent = siteContent["bottom-content"]["left-h4"];
bottomHeadings[1].textContent = siteContent["bottom-content"]["middle-h4"];
bottomHeadings[2].textContent = siteContent["bottom-content"]["right-h4"];
bottomParagraphs[0].textContent = siteContent["bottom-content"]["left-content"];
bottomParagraphs[1].textContent =
  siteContent["bottom-content"]["middle-content"];
bottomParagraphs[2].textContent =
  siteContent["bottom-content"]["right-content"];

// --- CONTACT ---
document.querySelector(".contact h4").textContent =
  siteContent.contact["contact-h4"];
const contactP = document.querySelectorAll(".contact p");
contactP[0].textContent = siteContent.contact.address;
contactP[1].textContent = siteContent.contact.phone;
contactP[2].textContent = siteContent.contact.email;

// --- FOOTER ---
const footerLink = document.querySelector("footer a");
footerLink.textContent = siteContent.footer.copyright;
footerLink.classList.add("bold");
