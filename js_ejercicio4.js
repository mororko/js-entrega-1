const buscador = document.getElementById('filtroInput');
const items = document. querySelectorAll('#lista li');

buscador.addEventListener('input', () => {
    const texto = buscador.value.toLowerCase().trim();
    items.forEach((item)=>{
        const contenido = item.textContent.toLowerCase();
        if(contenido.includes(texto)){
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    })
});
