const projects = document.querySelectorAll(".project");
// const links = document.querySelectorAll(".dots");
const pages = document.querySelectorAll(".scroll-page ul li")

const scrollAnimation = new IntersectionObserver(entries =>{
    entries.forEach(entry => {
        entry.target.classList.toggle("show", entry.isIntersecting);
        const id = entry.target.getAttribute("id");

        // links.forEach(li =>{
        //     if (li.classList.contains(id)) {
        //         li.classList.toggle("active");
        //     }
        // }); 

        pages.forEach(page =>{
            if(id[8] == 1) {
                page.classList.toggle("page-1");
            } else if (id[8] == 2) {
                page.classList.toggle("page-2");
            } else if (id[8] == 3) {
                page.classList.toggle("page-3");
            } else if (id[8] == 4) {
                page.classList.toggle("page-4");
            } else if (id[8] == 5) {
                page.classList.toggle("page-5");
            }
            
        })

        }); 
    
}, {
    threshold: .3,
});

projects.forEach(project => {
    scrollAnimation.observe(project);
});

const menu = document.querySelector(".menu");
const hamMenu = document.querySelector(".ham-menu");

hamMenu.addEventListener("click", () => {
    menu.classList.toggle("active");
    hamMenu.classList.toggle("active");
});

const aboutMe = document.querySelector("#about-me");
const menuAboutMe = document.querySelector("#menu-about-me")
const about = document.querySelector(".about");
const back = document.querySelector(".about-back")

aboutMe.addEventListener("click", () => {
    about.classList.toggle("active");
    back.classList.remove("clicked")
});

menuAboutMe.addEventListener("click", () => {
    about.classList.toggle("active");
    back.classList.remove("clicked")
});

back.addEventListener("click", () => {
    about.classList.toggle("active");
    back.classList.add("clicked");
});




