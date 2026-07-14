const menuButton = document.querySelector(".menu-mobile");
const navbar = document.querySelector(".navbar");


menuButton.addEventListener("click", ()=>{


    navbar.classList.toggle("active");


    menuButton.innerHTML = navbar.classList.contains("active")
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';


    lucide.createIcons();


});



document.querySelectorAll(".navbar a").forEach(link=>{


    link.addEventListener("click",()=>{

        navbar.classList.remove("active");

    });


});