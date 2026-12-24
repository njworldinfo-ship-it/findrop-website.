const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const CONTACT_EMAIL = "hello@yourdomain.com"; // Replace this before publishing.
const form = document.getElementById("demoForm");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent("FINDROP ERP demo enquiry");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nInstitution: ${data.get("institution")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nInstitution type: ${data.get("type")}\nRequirements: ${data.get("message")}`
  );
  const status = document.getElementById("formStatus");
  if (CONTACT_EMAIL === "hello@yourdomain.com") {
    status.textContent = "Before launch, replace hello@yourdomain.com in script.js with your real business email.";
    return;
  }
  status.textContent = "Opening your email app with the enquiry prepared…";
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
