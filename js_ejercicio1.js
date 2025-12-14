const btn = document.getElementById('btnColor');

btn.addEventListener('click', () => {
    const colorRandmom = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = colorRandmom;
});