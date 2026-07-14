const music = document.getElementById("bgMusic");

music.volume = 0.3;

document.addEventListener("click", function () {
    music.play();
}, { once: true });
new Typed("#typing",{

    strings:[
       
    " Rare Species Detected...",

"Likes Silence.",

"Certified Forest Lover 🌲",
"Social Media? Never Heard of It 📵",
  "One of a Kind 🦁"


    ],

    typeSpeed:45,

    backSpeed:20,

    backDelay:1800,

    loop:true

});
function scrollToReader(){

    document.getElementById("reader").scrollIntoView({

        behavior:"smooth"

    });

}
function scrollToSky(){

    document.getElementById("sky").scrollIntoView({

        behavior:"smooth"

    });

}
const foodCard = document.querySelector(".personality-card");

foodCard.addEventListener("click",()=>{

alert("Breaking News 📰\n\nMutton has officially declared you its biggest fan! 😂");

});
function showTime(id){

const cards=document.querySelectorAll(".time-card");

cards.forEach(card=>{

card.classList.remove("active");

});

document.getElementById(id).classList.add("active");

}
function startCelebration(){

    document.getElementById("celebration").style.display="flex";

    document.getElementById("celebration").scrollIntoView({
        behavior:"smooth"
    });

    confetti({
        particleCount:250,
        spread:180,
        origin:{y:0.6}
    });

}
function showLetter() {

    document.getElementById("letter").style.display = "block";

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

}
function openTimeMachine(){

document.getElementById("time-machine").style.display="flex";

document.getElementById("time-machine").scrollIntoView({

behavior:"smooth"

});

}
