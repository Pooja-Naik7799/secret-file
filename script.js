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
/*function startCelebration(){

    document.getElementById("celebration").style.display="flex";

    document.getElementById("celebration").scrollIntoView({
        behavior:"smooth"
    });

    confetti({
        particleCount:250,
        spread:180,
        origin:{y:0.6}
    });

}*/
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

    // Open the final memory after 5 seconds
    setTimeout(openFinalMemory,5000);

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
let finalTypedStarted = false;

function startFinalTyping(){

    if(finalTypedStarted) return;

    finalTypedStarted = true;

    new Typed("#lastTyping",{

        strings:[

        "You once said...<br><br>",

        "\"Life feels like an infinite loop...\"<br><br>",

        "Maybe... it isn't.<br><br>",

        "Maybe every closed door,<br>every delay,<br>every unanswered question...<br><br>",

        "is simply life saying,<br><b>'Not yet.'</b><br><br>",

        "Not because you aren't worthy.<br><br>",

        "Not because you aren't capable.<br><br>",

        "But because...<br><br>",

        "Some blessings<br>need the right version of you<br>before they arrive.<br><br>",

        "Trust the timing.<br><br>",

        "Keep walking.<br><br>",

        "One day,<br>everything will make sense.<br><br>",

        "Until then...<br>just keep being you. 🌿"

        ],

        typeSpeed:45,

        backSpeed:0,

        loop:false,

        showCursor:true

    });

}
function openFinalMemory(){

    document.getElementById("finalMemory").style.display="flex";

    document.getElementById("finalMemory").scrollIntoView({

        behavior:"smooth"

    });

    startFinalTyping();

}