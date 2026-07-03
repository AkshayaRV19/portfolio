

        // Mobile menu toggle
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.toggle('fa-bars');
                    icon.classList.toggle('fa-xmark');
                }
            });
            // Close mobile menu after tapping a link
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    const icon = menuBtn.querySelector('i');
                    if (icon) {
                        icon.classList.add('fa-bars');
                        icon.classList.remove('fa-xmark');
                    }
                });
            });
        }

        const themeToggle = document.getElementById('theme-toggle');
        const themeToggleMobile = document.getElementById('theme-toggle-mobile');
        const currentTheme = localStorage.getItem('theme') || 'light';
        if (currentTheme === 'dark') {
            document.body.classList.add('dark');
            if (themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
            if (themeToggleMobile) themeToggleMobile.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
        function updateTheme() {
            document.body.classList.toggle('dark');
            const isDark = document.body.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            const icon = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
            if (themeToggle) themeToggle.innerHTML = icon;
            if (themeToggleMobile) themeToggleMobile.innerHTML = icon;
        }
        if (themeToggle) themeToggle.addEventListener('click', updateTheme);
        if (themeToggleMobile) themeToggleMobile.addEventListener('click', updateTheme);
const lines = [
  "const dev = {",
  "  name: 'Akshaya',",
  "  role: 'Software Developer',",
  "  school: 'KRM public school',",
  "  university: 'SRM University',",
  "  degree: 'B.Tech Information Technology',",

  "};"
];
  
 
  const el = document.getElementById('terminal-text');
  let lineIndex = 0;
  let charIndex = 0;
  let output = '';
 
  function type() {
    if (lineIndex >= lines.length) {
      // pause, then restart the loop
      setTimeout(() => {
        output = '';
        lineIndex = 0;
        charIndex = 0;
        type();
      }, 1800);
      return;
    }
 
    output += lines[lineIndex][charIndex];
    el.textContent = output + '▌';
    charIndex++;
 
    if (charIndex >= lines[lineIndex].length) {
      output += '\n';
      lineIndex++;
      charIndex = 0;
      setTimeout(type, 250); // pause between lines
    } else {
      setTimeout(type, 30); // typing speed per character
    }
  }
 
  type();


const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){

            link.classList.add("active");

        }

    });

});
document.addEventListener("DOMContentLoaded", () => {
        const modal = document.getElementById("certificateModal");
        const modalImg = document.getElementById("modalImage");
        const closeBtn = document.getElementById("closeModalBtn");
        const images = document.querySelectorAll("[data-popup-target]");

        // Open Modal Event Handler
        images.forEach(img => {
            img.addEventListener("click", () => {
                modalImg.src = img.src;
                modalImg.alt = img.alt || "Certificate View";
                modal.classList.remove("hidden");
                document.body.style.overflow = "hidden"; // Prevent background scroll
            });
        });

        // Close Modal Function
        const closeModal = () => {
            modal.classList.add("hidden");
            modalImg.src = ""; // Clear memory cache
            document.body.style.overflow = ""; // Re-enable scroll
        };

        // Close via Button click
        closeBtn.addEventListener("click", closeModal);

        // Close via Backdrop background click
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close via ESC keyboard exit action
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !modal.classList.contains("hidden")) {
                closeModal();
            }
        });
    });



