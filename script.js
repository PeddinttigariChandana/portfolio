// // Mobile Menu
// const menuBtn = document.querySelector(".menu-btn");
// const nav = document.querySelector("nav");

// menuBtn.addEventListener("click", () => {
//     nav.classList.toggle("active");
// });

// // Close menu when link clicked
// document.querySelectorAll("nav a").forEach(link => {
//     link.addEventListener("click", () => {
//         nav.classList.remove("active");
//     });
// });

// Typing Animation
// const roles = [
//     "Python Developer",
//     "Full Stack Developer",
//     "Software Engineer",
//     "Frontend Developer"
// ];

// let roleIndex = 0;
// let charIndex = 0;
// let isDeleting = false;

// const typingElement = document.getElementById("typing");

// function typeEffect() {

//     const currentRole = roles[roleIndex];

//     if (!isDeleting) {
//         typingElement.textContent =
//             currentRole.substring(0, charIndex + 1);

//         charIndex++;

//         if (charIndex === currentRole.length) {
//             isDeleting = true;
//             setTimeout(typeEffect, 1500);
//             return;
//         }
//     } else {

//         typingElement.textContent =
//             currentRole.substring(0, charIndex - 1);

//         charIndex--;

//         if (charIndex === 0) {
//             isDeleting = false;
//             roleIndex++;

//             if (roleIndex === roles.length) {
//                 roleIndex = 0;
//             }
//         }
//     }

//     setTimeout(typeEffect, isDeleting ? 60 : 120);
// }

// typeEffect();

// // Scroll Reveal Animation
// const revealElements = document.querySelectorAll(
//     ".project-card, .skill-card, .about-content, .contact-container"
// );

// function revealOnScroll() {

//     const triggerBottom =
//         window.innerHeight * 0.85;

//     revealElements.forEach(element => {

//         const elementTop =
//             element.getBoundingClientRect().top;

//         if (elementTop < triggerBottom) {

//             element.style.opacity = "1";
//             element.style.transform = "translateY(0)";
//         }
//     });
// }

// revealElements.forEach(element => {
//     element.style.opacity = "0";
//     element.style.transform = "translateY(40px)";
//     element.style.transition =
//         "all 0.8s ease";
// });

// window.addEventListener("scroll", revealOnScroll);

// revealOnScroll();

// // Navbar Active Link
// const sections = document.querySelectorAll("section");
// const navLinks = document.querySelectorAll("nav a");

// window.addEventListener("scroll", () => {

//     let current = "";

//     sections.forEach(section => {

//         const sectionTop =
//             section.offsetTop - 120;

//         const sectionHeight =
//             section.clientHeight;

//         if (
//             pageYOffset >= sectionTop
//             &&
//             pageYOffset <
//             sectionTop + sectionHeight
//         ) {
//             current = section.getAttribute("id");
//         }
//     });

//     navLinks.forEach(link => {

//         link.classList.remove("active");

//         if (
//             link.getAttribute("href")
//             ===
//             "#" + current
//         ) {
//             link.classList.add("active");
//         }
//     });
// });


const roles = [
  "Frontend Developer",
  "Full Stack Developer",
  "Python Developer"
];

let index = 0;

function changeRole() {
  document.getElementById("typing").innerHTML = roles[index];
  index++;

  if (index === roles.length) {
    index = 0;
  }
}

changeRole();
setInterval(changeRole, 2000);