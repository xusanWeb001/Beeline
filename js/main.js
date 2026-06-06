// document.addEventListener("DOMContentLoaded", () => {

//     const toggle = document.getElementById("themeToggle");

//     if (!toggle) {
//         console.log("themeToggle topilmadi");
//         return;
//     }

//     function toggleTheme() {
//         const html = document.documentElement;

//         const isDark =
//             html.getAttribute("data-theme") === "dark";

//         html.setAttribute(
//             "data-theme",
//             isDark ? "light" : "dark"
//         );

//         toggle.setAttribute(
//             "aria-checked",
//             !isDark
//         );

//         document.body.classList.add("flash");

//         setTimeout(() => {
//             document.body.classList.remove("flash");
//         }, 280);
//     }

//     toggle.addEventListener("click", toggleTheme);

//     toggle.addEventListener("keydown", (e) => {
//         if (e.key === "Enter" || e.key === " ") {
//             e.preventDefault();
//             toggleTheme();
//         }
//     });

//     window.addEventListener("scroll", () => {
//         const header = document.querySelector("section.header");

//         if (!header) return;

//         header.style.boxShadow =
//             window.scrollY > 8
//                 ? "0 6px 40px rgba(0,0,0,.2)"
//                 : "";
//     });

// });