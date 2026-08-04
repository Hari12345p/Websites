// Typing Effect
const text = "Every Love Story is Beautiful, But Ours is my favorite ❤️";
let i = 0;
const typing = document.getElementById("typing");

function type() {
    if (i < text.length) {
        typing.textContent += text.charAt(i);
        i++;
        setTimeout(type, 70);
    }
}
type();


// Popup
const btn = document.getElementById("btn");
const popup = document.getElementById("popup");
const closeBtn = document.getElementById("close");

btn.addEventListener("click", () => {
    popup.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
});

btn.addEventListener("click", () => {
    popup.classList.add("show");
});

closeBtn.addEventListener("click", () => {
    popup.classList.remove("show");
});

popup.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.classList.remove("show");
    }
});


// Floating Hearts
const hearts = document.querySelector(".hearts");

setInterval(() => {

    const heart = document.createElement("span");

    const emojis = ["❤️","💕","💖","💘"];

    heart.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left = Math.random()*100 + "vw";
    heart.style.animationDuration = (5+Math.random()*5)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

},300);


// Welcome Screen
const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");


// Background Music
const bgMusic = document.getElementById("bgMusic");

bgMusic.volume = 0.4;

startBtn.addEventListener("click",()=>{

    bgMusic.play().catch((err)=>{
        console.log("Music Error:",err);
    });

    welcome.style.opacity="0";

    setTimeout(()=>{
        welcome.style.display="none";
    },1000);

});


// Stars
const stars = document.getElementById("stars");

for(let j=0;j<120;j++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*2+"s";
    star.style.animationDuration=(1+Math.random()*3)+"s";

    stars.appendChild(star);

}