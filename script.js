// QUITAR BIENVENIDA
setTimeout(() => {
    document.getElementById("bienvenida").style.display = "none";
}, 3000);

// ACTIVAR AUDIO
const video = document.getElementById("videoInicio");
const boton = document.getElementById("activarAudio");

boton.addEventListener("click", () => {
    video.muted = false;
    video.play();
});

// SCROLL ANIMACIÓN
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        let top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});