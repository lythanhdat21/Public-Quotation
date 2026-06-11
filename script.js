/*=============== BREAKPOINT =============== */
const menuIcon = document.querySelector("#menu-icon")
const navbar_1 = document.querySelector('header nav');

menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle('bx-x')
    navbar_1.classList.toggle('active')
})