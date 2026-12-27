document.documentElement.classList.add("js");

const button = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
const links = menu.querySelectorAll("a");

function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", open);
}

button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
links.forEach(link => link.addEventListener("click", () => setMenu(false)));

// Highlight the nav link for the section in view
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(link =>
      link.classList.toggle("active", link.hash === "#" + entry.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });

document.querySelectorAll("main section").forEach(section => observer.observe(section));
