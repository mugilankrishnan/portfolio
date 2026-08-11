/* ==========================================================
   NEXUS AI PORTFOLIO
   script.js - PART 1
   Loader • Typing • Cursor • Navbar • Scroll Progress
========================================================== */

// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const text = document.getElementById("loading-text");

    let count = 0;

    const interval = setInterval(() => {

        count++;

        text.innerHTML = count + "%";

        if (count >= 100) {

            clearInterval(interval);

            setTimeout(() => {

                loader.style.opacity = "0";

                loader.style.pointerEvents = "none";

                setTimeout(() => {

                    loader.style.display = "none";

                },600);

            },500);

        }

    },35);

});

// ==========================
// TYPING EFFECT
// ==========================

new Typed("#typing",{

    strings:[

        "Python Developer",

        "FastAPI Developer",

        "Backend Developer",

        "AI Enthusiast",

        "Machine Learning Learner"

    ],

    typeSpeed:70,

    backSpeed:40,

    backDelay:1500,

    loop:true

});

// ==========================
// CUSTOM CURSOR
// ==========================

const cursor=document.querySelector(".cursor");

const blur=document.querySelector(".cursor-blur");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left=e.clientX+"px";
    cursor.style.top=e.clientY+"px";

    blur.style.left=e.clientX+"px";
    blur.style.top=e.clientY+"px";

});

// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

const navbar=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        navbar.style.background="rgba(5,8,22,.85)";
        navbar.style.boxShadow="0 0 20px rgba(0,245,255,.2)";

    }

    else{

        navbar.style.background="rgba(0,0,0,.25)";
        navbar.style.boxShadow="none";

    }

});

// ==========================
// ACTIVE NAV LINK
// ==========================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        if(window.scrollY>=top){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ==========================
// SCROLL TO TOP BUTTON
// ==========================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.right="30px";
topBtn.style.bottom="30px";
topBtn.style.width="55px";
topBtn.style.height="55px";
topBtn.style.borderRadius="50%";
topBtn.style.border="none";
topBtn.style.display="none";
topBtn.style.cursor="pointer";
topBtn.style.fontSize="20px";
topBtn.style.background="#00F5FF";
topBtn.style.color="#000";
topBtn.style.zIndex="999";

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ==========================
// CONSOLE MESSAGE
// ==========================

console.log("%cNEXUS AI Portfolio Loaded","color:#00F5FF;font-size:20px;font-weight:bold;");
/* ==========================================================
   NEXUS AI PORTFOLIO
   script.js - PART 2
   Particles • Skill Bars • Floating Cards • Counters
========================================================== */

// ======================================
// PARTICLES.JS
// ======================================

particlesJS("particles-js", {

    particles: {

        number: {
            value: 90,
            density: {
                enable: true,
                value_area: 1000
            }
        },

        color: {
            value: ["#00F5FF", "#8B5CF6", "#00FF99"]
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.4
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#00F5FF",
            opacity: 0.25,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out"
        }

    },

    interactivity: {

        detect_on: "canvas",

        events: {

            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            }

        },

        modes: {

            grab: {
                distance: 170
            },

            push: {
                particles_nb: 4
            }

        }

    },

    retina_detect: true

});

// ======================================
// SKILL BAR ANIMATION
// ======================================

const progressBars = document.querySelectorAll(".progress-bar");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const width = entry.target.dataset.width;

            entry.target.style.width = width;

        }

    });

},{
    threshold:0.4
});

progressBars.forEach(bar=>{

    observer.observe(bar);

});

// ======================================
// FLOATING PROJECT CARD
// ======================================

const cards=document.querySelectorAll(

".project-card,.skill-card,.certificate-card,.glass-card"

);

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=((x/rect.width)-0.5)*20;

        const rotateX=((y/rect.height)-0.5)*-20;

        card.style.transform=

        `perspective(1000px)

        rotateX(${rotateX}deg)

        rotateY(${rotateY}deg)

        translateY(-8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform=

        "perspective(1000px) rotateX(0) rotateY(0)";

    });

});

// ======================================
// HERO IMAGE FLOAT
// ======================================

const profile=document.querySelector(".profile-card");

let angle=0;

function floatProfile(){

    angle+=0.02;

    if(profile){

        profile.style.transform=

        `translateY(${Math.sin(angle)*10}px)`;

    }

    requestAnimationFrame(floatProfile);

}

floatProfile();

// ======================================
// NUMBER COUNTER
// ======================================

const counters=document.querySelectorAll("[data-count]");

const counterObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

let counter=entry.target;

let target=+counter.dataset.count;

let current=0;

let increment=target/120;

function update(){

current+=increment;

if(current<target){

counter.innerText=Math.floor(current);

requestAnimationFrame(update);

}

else{

counter.innerText=target;

}

}

update();

}

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});

// ======================================
// HERO GLOW FOLLOW
// ======================================

const hero=document.querySelector(".hero");

hero.addEventListener("mousemove",(e)=>{

const x=e.clientX/window.innerWidth*100;

const y=e.clientY/window.innerHeight*100;

hero.style.background=

`radial-gradient(circle at ${x}% ${y}%,

rgba(0,245,255,.12),

transparent 45%)`;

});

hero.addEventListener("mouseleave",()=>{

hero.style.background="transparent";

});

// ======================================
// RANDOM NEON SHADOW
// ======================================

setInterval(()=>{

document.documentElement.style.setProperty(

'--cyan',

Math.random()>0.5

?

'#00F5FF'

:

'#00ffd5'

);

},5000);

// ======================================
// TERMINAL MESSAGE
// ======================================

const messages=[

"Initializing AI Core...",

"Loading Neural Network...",

"Connecting Python Modules...",

"FastAPI Ready...",

"System Online..."

];

let i=0;

function terminalLoop(){

const typing=document.getElementById("loading-text");

if(typing){

typing.innerHTML=messages[i];

i++;

if(i>=messages.length){

i=0;

}

}

}

setInterval(terminalLoop,2500);
/* ==========================================================
   NEXUS AI PORTFOLIO
   script.js - PART 3
   Mobile Menu • Contact Form • Matrix Rain • Neon Trail
========================================================== */

// ======================================
// MOBILE MENU
// ======================================

const menuBtn=document.querySelector(".menu-btn");

const navMenu=document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navMenu.classList.toggle("show");

});

}

document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navMenu.classList.remove("show");

});

});

// ======================================
// CONTACT FORM
// ======================================

const form=document.querySelector(".contact-form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const inputs=form.querySelectorAll("input,textarea");

let valid=true;

inputs.forEach(input=>{

if(input.value.trim()===""){

input.style.border="2px solid red";

valid=false;

}

else{

input.style.border="1px solid rgba(255,255,255,.08)";

}

});

if(valid){

alert("✅ Thank you! Your message has been received.");

form.reset();

}

});

}

// ======================================
// MATRIX RAIN
// ======================================

const canvas=document.createElement("canvas");

canvas.id="matrixCanvas";

canvas.style.position="fixed";
canvas.style.top="0";
canvas.style.left="0";
canvas.style.width="100%";
canvas.style.height="100%";
canvas.style.zIndex="-10";
canvas.style.opacity=".08";

document.body.appendChild(canvas);

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

const letters="01ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const fontSize=16;

const columns=Math.floor(canvas.width/fontSize);

const drops=[];

for(let x=0;x<columns;x++){

drops[x]=1;

}

function drawMatrix(){

ctx.fillStyle="rgba(5,8,22,.08)";

ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="#00F5FF";

ctx.font=fontSize+"px monospace";

for(let i=0;i<drops.length;i++){

const text=letters[Math.floor(Math.random()*letters.length)];

ctx.fillText(text,i*fontSize,drops[i]*fontSize);

if(drops[i]*fontSize>canvas.height && Math.random()>0.975){

drops[i]=0;

}

drops[i]++;

}

}

setInterval(drawMatrix,35);

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

});

// ======================================
// NEON MOUSE TRAIL
// ======================================

document.addEventListener("mousemove",(e)=>{

const dot=document.createElement("div");

dot.style.position="fixed";

dot.style.left=e.clientX+"px";

dot.style.top=e.clientY+"px";

dot.style.width="8px";

dot.style.height="8px";

dot.style.borderRadius="50%";

dot.style.background="#00F5FF";

dot.style.pointerEvents="none";

dot.style.boxShadow="0 0 15px #00F5FF";

dot.style.zIndex="9998";

document.body.appendChild(dot);

setTimeout(()=>{

dot.style.transition="all .6s";

dot.style.opacity="0";

dot.style.transform="scale(3)";

},20);

setTimeout(()=>{

dot.remove();

},600);

});

// ======================================
// SECTION FADE-IN
// ======================================

const revealSections=document.querySelectorAll("section");

const revealObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{

threshold:.15

});

revealSections.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(60px)";

section.style.transition="all .8s ease";

revealObserver.observe(section);

});

// ======================================
// BUTTON RIPPLE EFFECT
// ======================================

document.querySelectorAll(".btn,.project-btn,.contact-form button").forEach(btn=>{

btn.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const rect=btn.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.position="absolute";

ripple.style.borderRadius="50%";

ripple.style.background="rgba(255,255,255,.35)";

ripple.style.left=(e.clientX-rect.left-size/2)+"px";

ripple.style.top=(e.clientY-rect.top-size/2)+"px";

ripple.style.transform="scale(0)";

ripple.style.transition=".6s";

btn.style.position="relative";

btn.style.overflow="hidden";

btn.appendChild(ripple);

requestAnimationFrame(()=>{

ripple.style.transform="scale(4)";

ripple.style.opacity="0";

});

setTimeout(()=>{

ripple.remove();

},600);

});

});

// ======================================
// END OF PART 3
// ======================================

console.log("✅ NEXUS AI Effects Loaded");
/* ==========================================================
   NEXUS AI PORTFOLIO
   script.js - PART 4 (FINAL)
   Final Effects • Boot Sequence • Glow • Performance
========================================================== */

// ======================================
// RANDOM CYBERPUNK GLOW
// ======================================

const glowElements=document.querySelectorAll(

".project-card,.skill-card,.certificate-card,.glass-card,.contact-card"

);

setInterval(()=>{

glowElements.forEach(card=>{

const colors=[

"#00F5FF",

"#8B5CF6",

"#00FF99"

];

const color=colors[Math.floor(Math.random()*colors.length)];

card.style.boxShadow=`0 0 25px ${color}`;

setTimeout(()=>{

card.style.boxShadow="";

},1200);

});

},6000);

// ======================================
// PROFILE IMAGE HOVER
// ======================================

const profileImage=document.querySelector(".profile-card img");

if(profileImage){

profileImage.addEventListener("mouseenter",()=>{

profileImage.style.transform="scale(1.08) rotate(3deg)";

profileImage.style.transition=".4s";

});

profileImage.addEventListener("mouseleave",()=>{

profileImage.style.transform="scale(1) rotate(0deg)";

});

}

// ======================================
// BUTTON HOVER GLOW
// ======================================

document.querySelectorAll(

".btn,.project-btn,.contact-form button"

).forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 0 35px #00F5FF";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="";

});

});

// ======================================
// NAVBAR ACTIVE SHADOW
// ======================================

window.addEventListener("scroll",()=>{

const scroll=window.scrollY;

navbar.style.backdropFilter="blur(18px)";

navbar.style.borderBottom=

scroll>80

?

"1px solid rgba(0,245,255,.3)"

:

"1px solid rgba(255,255,255,.08)";

});

// ======================================
// PAGE VISIBILITY
// ======================================

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

document.title="👋 Come Back | Mugilan Portfolio";

}

else{

document.title="Mugilan K | Python Developer";

}

});

// ======================================
// PRELOAD IMAGES
// ======================================

const preload=[

"assets/profile.png",

"assets/logo.png"

];

preload.forEach(src=>{

const img=new Image();

img.src=src;

});

// ======================================
// AI BOOT MESSAGE
// ======================================

window.setTimeout(()=>{

console.log("%c===================================",

"color:#00F5FF;font-size:16px;");

console.log("%c NEXUS AI SYSTEM ONLINE",

"color:#00FF99;font-size:18px;font-weight:bold;");

console.log("%c Welcome Mugilan 🚀",

"color:#ffffff;font-size:16px;");

console.log("%c Python Developer",

"color:#00F5FF;font-size:15px;");

console.log("%c FastAPI Developer",

"color:#8B5CF6;font-size:15px;");

console.log("%c AI Enthusiast",

"color:#00FF99;font-size:15px;");

console.log("%c===================================",

"color:#00F5FF;font-size:16px;");

},1500);

// ======================================
// PERFORMANCE
// ======================================

window.addEventListener("resize",()=>{

requestAnimationFrame(()=>{

document.body.style.overflowX="hidden";

});

});

// ======================================
// OPTIONAL KEYBOARD SHORTCUT
// Press H to go Home
// ======================================

document.addEventListener("keydown",(e)=>{

if(e.key==="h"||e.key==="H"){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

});

// ======================================
// INITIALIZE EVERYTHING
// ======================================

document.addEventListener("DOMContentLoaded",()=>{

console.log("🚀 NEXUS AI Portfolio Ready");

document.body.classList.add("loaded");

});

// ======================================
// END OF FILE
// ======================================