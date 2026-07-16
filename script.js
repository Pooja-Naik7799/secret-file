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
function scrollToWarning(){

document.getElementById("warning").scrollIntoView({

behavior:"smooth"

});

}function scrollToJourney(){

document.querySelector(".journey").scrollIntoView({

behavior:"smooth"

});

}
function scrollToClassified() {

    document.getElementById("classified").scrollIntoView({
        behavior: "smooth"
    });

}
function scrollToSky(){

    document.getElementById("sky").scrollIntoView({

        behavior:"smooth"

    });

}
function scrollToNature(){

document.querySelector(".nature").scrollIntoView({

behavior:"smooth"

});

}
const cards=document.querySelectorAll(".personality-card");

cards.forEach(card=>{

card.addEventListener("click",()=>{

alert("🍖 Breaking News!\n\nMutton has officially declared you its biggest fan 😂");

});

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
/*function showLetter(){

document.getElementById("night").style.display="none";

document.getElementById("letter").style.display="flex";

document.getElementById("letter").scrollIntoView({

behavior:"smooth"

});

}*/
function showLetter(){

document.getElementById("night").style.display="none";

document.getElementById("letter").style.display="block";

document.getElementById("letter").scrollIntoView({

behavior:"smooth"

});

let facts=document.querySelectorAll(".fact");

let i=0;

setTimeout(function(){

document.getElementById("facts").style.display="block";

showFact();

},2500);

function showFact(){

if(i<facts.length){

facts[i].style.display="block";

i++;

setTimeout(showFact,2500);

}

}

}

function showWarning(){

document.getElementById("letter").style.display="none";

document.getElementById("warning").style.display="flex";

document.getElementById("warning").scrollIntoView({

behavior:"smooth"

});

}
function openTimeMachine(){

document.getElementById("warning").style.display="none";

document.getElementById("time-machine").style.display="flex";

document.getElementById("time-machine").scrollIntoView({

behavior:"smooth"

});

}
function scrollToJourney(){

document.querySelector(".journey").scrollIntoView({

behavior:"smooth"

});

}
let currentFact=0;

const facts=document.querySelectorAll("#factContainer .fact");

function nextFact(){

facts[currentFact].classList.remove("active");

currentFact++;

if(currentFact<facts.length){

facts[currentFact].classList.add("active");

}

if(currentFact===facts.length-1){

document.getElementById("nextFactBtn").style.display="none";

}

}