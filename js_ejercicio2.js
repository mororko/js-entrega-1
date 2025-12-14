let clics = 0;

const btnContar = document.getElementById('btnContar');
const contador = document.getElementById('contador');

btnContar.addEventListener('click', () => {
    clics++;
    contador.textContent = `Clics: ${clics}`;
});