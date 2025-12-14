const input = document.getElementById('inputTexto');
const bntAgregar = document.getElementById('btnAgregar');
const lista = document.getElementById('listaElementos');


bntAgregar.addEventListener('click', () => {
    const texto = input.value.trim();

    if (texto === '') {
        alert('Por favor, ingrese un texto válido.');
        return;
    }

    const li = document.createElement('li');
    li.textContent = texto;

    // Boton para eliminar el elemento
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.style.marginLeft = '10px';
    btnEliminar.addEventListener('click', () => {
        lista.removeChild(li);
    });

    li.appendChild(btnEliminar);


    lista.appendChild(li);

    input.value = '';

});