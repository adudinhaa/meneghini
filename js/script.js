lucide.createIcons();

const header = document.querySelector(".header");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});

AOS.init({
    duration:1000,
    once:true
});

const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(btn => btn.classList.remove("active"));
        contents.forEach(content => content.classList.remove("active"));

        tab.classList.add("active");

        document
            .getElementById(tab.dataset.tab)
            .classList.add("active");

    });

});

/* ==========================
   SLIDER DE AVALIAÇÕES
========================== */

const track = document.querySelector(".review-track");
const cards = document.querySelectorAll(".review-card");

const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;

function updateReview(){

    track.style.transform = `translateX(-${index * 100}%)`;

}

next.addEventListener("click", ()=>{

    index++;

    if(index >= cards.length){

        index = 0;

    }

    updateReview();

});

prev.addEventListener("click", ()=>{

    index--;

    if(index < 0){

        index = cards.length - 1;

    }

    updateReview();

});

setInterval(()=>{

    index++;

    if(index >= cards.length){

        index = 0;

    }

    updateReview();

},5000);