// Scroll animation
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", ()=>{
    sections.forEach(section=>{
        const top = section.getBoundingClientRect().top;
        const screen = window.innerHeight;
        if(top < screen - 100){
            section.classList.add("show");
        }
    });
});

// Typing effect
const text = "IT Fresher | Java | Python | SQL | Data Enthusiast";
let i = 0;
function typing(){
    if(i < text.length){
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing,40);
    }
}
typing();

// Particles
particlesJS("particles-js", {
    particles:{
        number:{value:80},
        size:{value:3},
        move:{speed:1},
        line_linked:{enable:true}
    }
});
