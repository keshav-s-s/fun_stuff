
const music = document.getElementById('bgMusic');
const countdown = document.getElementById('countdown');

window.addEventListener('load', () => {

    const attemptPlay = () => {
        music.play().catch(()=>{});
    };

    attemptPlay();

    document.addEventListener('click', attemptPlay, {once:true});
    document.addEventListener('touchstart', attemptPlay, {once:true});
});

const birthday = new Date('May 28, 2026 00:00:00').getTime();

setInterval(() => {

    const now = new Date().getTime();
    const distance = birthday - now;

    const days = Math.floor(distance / (1000*60*60*24));
    const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));

    countdown.innerHTML = `${days} Days ${hours} Hours Until Pammu Turns 20 ❤️`;

},1000);

function startStory(){
    document.getElementById('introScreen').classList.add('hidden');
    document.getElementById('storyContainer').classList.remove('hidden');
}

function nextChapter(id){

    document.querySelectorAll('.chapter').forEach(ch=>{
        ch.classList.remove('active');
    });

    document.getElementById(id).classList.add('active');

    if(id === 'chapter5'){
        launchFireworks();
    }
}

function resetStory(){

    document.querySelectorAll('.chapter').forEach(ch=>{
        ch.classList.remove('active');
    });

    document.getElementById('chapter1').classList.add('active');

    document.getElementById('storyContainer').classList.add('hidden');
    document.getElementById('introScreen').classList.remove('hidden');
}

function restartChoices(){

    document.querySelectorAll('.chapter').forEach(ch=>{
        ch.classList.remove('active');
    });

    document.getElementById('chapter1').classList.add('active');

    window.scrollTo({
        top:0,
        behavior:'smooth'
    });
}

function openSecret(){

    const password = prompt("Enter the secret password ❤️ (the name you usually call me 😉)");

    if(password && password.toLowerCase() === 'pannikutty'){
        document.getElementById('secretOverlay').classList.remove('hidden');
    }
    else{
        alert("Wrong password 😭");
    }
}

function closeSecret(){
    document.getElementById('secretOverlay').classList.add('hidden');
}

const messages = [
    "Forever isn’t enough with you ❤️",
    "Pammu = my peace 🌙",
    "Happy Birthday Baby 🎂",
    "You make life beautiful ✨"
];

function createStars(){

    const container = document.getElementById('stars-container');

    for(let i=0;i<80;i++){

        const star = document.createElement('div');

        star.classList.add('star');

        star.style.left = Math.random()*window.innerWidth + 'px';
        star.style.top = Math.random()*window.innerHeight + 'px';

        star.addEventListener('click', ()=>{

            const popup = document.createElement('div');

            popup.classList.add('secret-popup');

            popup.innerHTML = `
                <h2>${messages[Math.floor(Math.random()*messages.length)]}</h2>
                <button onclick="this.parentElement.remove()">Close</button>
            `;

            document.body.appendChild(popup);
        });

        container.appendChild(star);
    }
}

createStars();

setInterval(()=>{

    const balloon = document.createElement('div');

    balloon.classList.add('balloon');

    balloon.innerHTML = ['🎈','❤️','✨','🎂'][Math.floor(Math.random()*4)];

    balloon.style.left = Math.random()*window.innerWidth + 'px';
    balloon.style.animationDuration = (Math.random()*5+5) + 's';

    document.body.appendChild(balloon);

    setTimeout(()=>{
        balloon.remove();
    },10000);

},700);

let fireworksStarted = false;

function launchFireworks(){

    if(fireworksStarted) return;

    fireworksStarted = true;

    setInterval(()=>{

        const firework = document.createElement('div');

        firework.classList.add('firework');

        firework.innerHTML = '🎆';

        firework.style.left = Math.random()*window.innerWidth + 'px';
        firework.style.top = Math.random()*window.innerHeight + 'px';

        document.body.appendChild(firework);

        setTimeout(()=>{
            firework.remove();
        },1500);

    },400);
}

const canvas = document.getElementById('constellation');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for(let i=0;i<120;i++){

    stars.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        radius:Math.random()*2,
        dx:(Math.random()-0.5)*0.3,
        dy:(Math.random()-0.5)*0.3
    });
}

function animateStars(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    stars.forEach(star=>{

        ctx.beginPath();
        ctx.arc(star.x,star.y,star.radius,0,Math.PI*2);
        ctx.fillStyle='white';
        ctx.fill();

        star.x += star.dx;
        star.y += star.dy;

        if(star.x<0 || star.x>canvas.width) star.dx *= -1;
        if(star.y<0 || star.y>canvas.height) star.dy *= -1;
    });

    for(let i=0;i<stars.length;i++){

        for(let j=i;j<stars.length;j++){

            let distance = Math.sqrt(
                (stars[i].x-stars[j].x)**2 +
                (stars[i].y-stars[j].y)**2
            );

            if(distance<100){

                ctx.beginPath();
                ctx.moveTo(stars[i].x,stars[i].y);
                ctx.lineTo(stars[j].x,stars[j].y);
                ctx.strokeStyle='rgba(255,255,255,0.05)';
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animateStars);
}

animateStars();

window.addEventListener('resize',()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
