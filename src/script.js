const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuIcon = document.getElementById("menu-icon");

if (menuBtn && mobileMenu && menuIcon) {
    menuBtn.addEventListener("click", function () {
        mobileMenu.classList.toggle("hidden");

        if (mobileMenu.classList.contains("hidden")) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
            menuBtn.setAttribute("aria-expanded", "false");
        } else {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
            menuBtn.setAttribute("aria-expanded", "true");
        }
    })
}

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () =>{
    if(window.scrollY>50){
        header.classList.add('bg-neutral-950/90', 'backdrop-blur-md', 'shadow-lg');
    }
    else{
        header.classList.remove('bg-neutral-950/90', 'backdrop-blur-md', 'shadow-lg')
    }
})