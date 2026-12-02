let menuIcono = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcono.onclick = () => {
    menuIcono.classList.toggle('bx-x')
    navbar.classList.toggle('active')
}