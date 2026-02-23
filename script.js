// =========================================
// 1. CONTADOR REGRESIVO
// =========================================
const fechaEvento = new Date("Feb 28, 2026 18:00:00").getTime();

const actualizarContador = () => {
    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {
        document.querySelector(".countdown").innerHTML = "<h2>¡Llegó el día! 🎂</h2>";
        return;
    }

    const d = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const h = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById("dias").innerText = d;
    document.getElementById("horas").innerText = h;
    document.getElementById("minutos").innerText = m;
    document.getElementById("segundos").innerText = s;

        // ---PARA EL SALTO DE LOS SEGUNDOS ---
    const cajaSegundos = document.getElementById("segundos").parentElement;
    cajaSegundos.classList.remove("animar-salto");
    void cajaSegundos.offsetWidth; // Truco para resetear la animación
    cajaSegundos.classList.add("animar-salto");
};

setInterval(actualizarContador, 1000);
actualizarContador();

// =========================================
// 2. FONDO DE NÚMEROS FLOTANDO (Math.random)
// =========================================
const fondo = document.getElementById("background-numbers");
if(fondo) {
    for (let i = 0; i < 25; i++) {
        let num = document.createElement("span");
        num.innerText = Math.floor(Math.random() * 9) + 1;
        num.style.left = Math.random() * 100 + "vw";
        num.style.color = `hsl(${Math.random() * 360}, 80%, 70%)`;
        num.style.fontSize = (Math.random() * 20 + 25) + "px";
        num.style.animationDuration = (Math.random() * 10 + 8) + "s";
        num.style.animationDelay = (Math.random() * 5) + "s";
        fondo.appendChild(num);
    }
}

// =========================================
// 3. MODAL Y CONFETI
// =========================================
const modal = document.getElementById("modal");
const openBtn = document.getElementById("openInvite");
const closeBtn = document.getElementById("closeModal");

function lanzarExplosionConfeti() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#8b00ff']
        });
    }
}

openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
    lanzarExplosionConfeti();
});

closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

window.onclick = (event) => {
    if (event.target == modal) modal.classList.add("hidden");
};

// Confeti al tocar números del contador
document.querySelectorAll('.countdown div').forEach(box => {
    box.addEventListener('click', lanzarExplosionConfeti);
});

// =========================================
// 4. MÚSICA
// =========================================
const music = document.getElementById("bgMusic");
const toggle = document.getElementById("musicToggle");

toggle.addEventListener("change", () => {
    toggle.checked ? music.play() : music.pause();
});

