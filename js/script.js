const cards = document.querySelectorAll(".card");

/* SCROLL + ANIMACIÓN */
window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            card.classList.add("show");
        }
    });

    let scroll = document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    document.querySelector(".progress-bar").style.width = (scroll / height) * 100 + "%";
});

/* MODO OSCURO */
function toggleMode() {
    document.body.classList.toggle("light");
}

/* PRESENTACIÓN CON TEXTO */
let i = 0;

function startPresentation() {
    window.scrollTo(0, 0);
    i = 0;
    showSlide();
}

function showSlide() {
    if (i >= cards.length) return;

    cards[i].scrollIntoView({ behavior: "smooth" });

    cards[i].style.transform = "scale(1.1)";
    cards[i].style.boxShadow = "0 0 40px cyan";

    setTimeout(() => {
        cards[i].style.transform = "scale(1)";
    }, 1500);

    i++;
    setTimeout(showSlide, 3000);
}

/* PARTICULAS */
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = Array.from({length: 80}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3,
    speed: Math.random()
}));

function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p => {
        p.y += p.speed;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fillStyle = "white";
        ctx.fill();
    });

    requestAnimationFrame(animate);
}

animate();