document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // ==================== 1. Preloader ====================
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        preloader.style.opacity = "0";
        setTimeout(() => {
          preloader.style.display = "none";
        }, 600);
      }, 800);
    });
  }

  // ==================== 2. Mobile Menu Toggle ====================
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const menuIcon = menuBtn?.querySelector("i");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      menuIcon.classList.toggle("fa-bars");
      menuIcon.classList.toggle("fa-times");
    });

    // Close menu when any link is clicked
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.classList.add("fa-bars");
        menuIcon.classList.remove("fa-times");
      });
    });
  }

  // ==================== 3. Active Navigation on Scroll ====================
  window.addEventListener("scroll", () => {
    let current = "";
    const sections = document.querySelectorAll("section[id]");

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.classList.remove("active");
      if (a.getAttribute("href") === `#${current}`) {
        a.classList.add("active");
      }
    });
  });

  // ==================== 4. Back to Top Button ====================
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 600) {
      backToTop?.classList.add("show");
    } else {
      backToTop?.classList.remove("show");
    }
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ==================== 5. Smooth Scroll for All Anchor Links ====================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 90,
            behavior: "smooth",
          });
        }
      }
    });
  });

  
  // ==================== 7. Auto News Slider (every 6 seconds) ====================
  const newsContainer = document.querySelector(".news-cards");
  if (newsContainer && window.innerWidth > 768) {
    let scrollAmount = 0;
    const cardWidth = document.querySelector(".news-card")?.offsetWidth + 30 || 400;

    setInterval(() => {
      scrollAmount += cardWidth;
      if (scrollAmount >= newsContainer.scrollWidth - newsContainer.clientWidth + 50) {
        scrollAmount = 0;
      }
      newsContainer.scrollTo({
        left: scrollAmount,
        behavior: "smooth",
      });
    }, 6000);
  }
});




// ====== 5-Slide Carousel – Sirf JavaScript (Aapka HTML/CSS same rahega) ======

const aiSlides = [
  { title: "Inauguration of Artificial Intelligence Laboratory", date: "1 Sep 2025", text1: "Mehran University of Engineering & Technology, Jamshoro, in collaboration with MUET Alumni - North America Chapter, has established a state-of-the-art Artificial Intelligence Laboratory...", text2: "The lab was inaugurated by Prof. Dr. Tauha Hussain Ali, Vice Chancellor MUET, Engr. Tufail Memon, President MUAA...", image: "arti.jpg", link: "#" },
  { title: "Engr. Dr. Fauzia Idrees Abro Appointed Global Ambassador", date: "5 Mar 2025", text1: "Mehran University of Engineering & Technology (MUET) takes immense pride in announcing that its distinguished alumna, Engr. Dr. Fauzia Idrees Abro, has been appointed as the Global Ambassador for Responsible AI for the UK by the Global Council for Responsible AI (GCRAI).", image: "dr.png", link: "#" },
  { title: "MUET Alumnus Mehran Memon Recognized for Transformative Contributions to Eye Health", date: "29 Mar 2025", text1: "Mehran University of Engineering and Technology (MUET) takes immense pride in the outstanding achievements of its alumnus, Mehran Memon, who has made remarkable contributions to the field of eye health in Pakistan and beyond.", image: "memon.png", link: "#" },
  { title: "MUET Alumni Convention 2025", date: "24 Feb 2025", text1: "Mehran University of Engineering & Technology, in collaboration with the Mehran University Alumni Association and the MUET Alumni Development Cell, successfully organized the MUET Alumni Convention 2025 at Students’ Square, MUET, Jamshoro. The event witnessed an overwhelming response, bringing together over 1,200 alumni from batches spanning 1963 to 2020, making it one of the largest alumni gatherings in the university’s history.", image: "muete.jpeg", link: "#" },
  { title: "Dr. Rabeea Jaffari at TechWomen 2024!", date: "19 Dec 2024", text1: "We are pleased to announce that Dr. Rabeea Jaffari, Assistant Professor in the Department of Software Engineering, MUET, has been selected as one of 100 emerging women leaders in STEM globally for the prestigious TechWomen 2024 program in Silicon Valley, USA! Out of over 6,000 applicants, her selection reflects her exceptional dedication, talent, and impact in STEM.", image: "jaffery.jpeg", link: "#" }
];

let aiCurrent = 0;

function updateAISlide() {
  document.getElementById("aiTitle").textContent = aiSlides[aiCurrent].title;
  document.getElementById("aiDate").textContent = aiSlides[aiCurrent].date;
  document.getElementById("aiText1").textContent = aiSlides[aiCurrent].text1;
  document.getElementById("aiText2").textContent = aiSlides[aiCurrent].text2;
  document.getElementById("aiImage").src = aiSlides[aiCurrent].image;
  document.getElementById("aiLink").href = aiSlides[aiCurrent].link;
  document.getElementById("aiCurrent").textContent = aiCurrent + 1;
}

document.getElementById("aiNext").addEventListener("click", () => {
  aiCurrent = (aiCurrent + 1) % aiSlides.length;
  updateAISlide();
});

document.getElementById("aiPrev").addEventListener("click", () => {
  aiCurrent = (aiCurrent - 1 + aiSlides.length) % aiSlides.length;
  updateAISlide();
});

updateAISlide(); // Start

