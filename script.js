// Smooth scroll for "View My Work" button

document.getElementById("viewWorkBtn").addEventListener("click", function () {

  document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });

});

// Optional: Highlight active nav link on scroll

window.addEventListener("scroll", () => {

  const sections = document.querySelectorAll("section");

  const navLinks = document.querySelectorAll("nav a");

  let current = "";

  sections.forEach((section) => {

    const sectionTop = section.offsetTop - 100;

    if (scrollY >= sectionTop) {

      current = section.getAttribute("id");

    }

  });

  navLinks.forEach((link) => {

    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {

      link.classList.add("active");

    }

  });

});