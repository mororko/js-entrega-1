const tiempo =document.getElementById('tiempo');
const btnIniciar =document.getElementById('iniciar');
const btnPausar =document.getElementById('pausar');
const btnReiniciar =document.getElementById('reiniciar');

let segundosTotales = 0;
let intervalo = null;

function actualizarTiempo() {
    tiempo.textContent = formatearTiempo(segundosTotales);
}

function formatearTiempo(segundos) {
    const horas = Math.floor(segundos / 3600);
    const minutos = Math.floor((segundos % 3600) / 60);
    const segundosRestantes = segundos % 60;

    const hh = String(horas).padStart(2, '0');
    const mm = String(minutos).padStart(2, '0');
    const ss = String(segundosRestantes).padStart(2, '0');

    return `${hh}:${mm}:${ss}`;

}


btnIniciar.addEventListener('click', () => {
    if (intervalo) return;

    intervalo = setInterval(() => {
        segundosTotales++;
        actualizarTiempo();
    }, 1000);
});

btnPausar.addEventListener('click', () => {
    clearInterval(intervalo);
    intervalo = null;
});

btnReiniciar.addEventListener('click', () => {
    clearInterval(intervalo);
    intervalo = null;
    segundosTotales = 0;
    actualizarTiempo();
});


actualizarTiempo();