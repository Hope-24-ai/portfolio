// ===== Smooth Scrolling for Navigation Links =====
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId.startsWith('#')) {
      document.querySelector(targetId).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// ===== Scroll Spy (auto-update active nav) =====
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

function changeActiveNav() {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", changeActiveNav);

// ===== Fade-In Animation for Sections on Scroll =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach(section => {
  section.classList.add('hidden');
  observer.observe(section);
});

// ===== Contact Form Submission =====
(function() {
  emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key
})();

document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.sendForm('YOUR_SERVICE_ID', 'template_xjt1biv', this) // Replace with your service and template IDs
    .then(function() {
      alert('Message sent successfully!');
      document.querySelector('form').reset();
    }, function(error) {
      alert('Failed to send message: ' + error.text);
    });
});

// ===== Typed.js Animation for Subtitle =====
document.addEventListener('DOMContentLoaded', function() {
  var typed = new Typed('.typing', {
    strings: ['Software Engineer & Full-Stack Developer'],
    typeSpeed: 50,
    backSpeed: 25,
    loop: true
  });
});

