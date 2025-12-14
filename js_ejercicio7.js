const length = document.getElementById('length');
const btnGenerar = document.getElementById('btnGenerar');
const password = document.getElementById('password');
const mensaje = document.getElementById('mensaje');


btnGenerar.addEventListener('click', () => {

    const valor = length.value.trim();

    mensaje.textContent = '';
    password.textContent = '';

    if (valor === '') {
        mensaje.textContent = 'Por favor ingrese un valor';
        return;
    }

    const longitud = Number(valor);
    
    if(Number.isNaN(longitud) || longitud < 4) {
        mensaje.textContent = 'Por favor ingrese un número mayor o igual a 4';
        return;
    }

    password.textContent = 'Contraseña generada: ' + generarPassword(longitud);


});

function generarPassword(longitud) {
    const mayusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const minusculas = 'abcdefghijklmnopqrstuvwxyz';
    const numeros = '0123456789';
    const simbolos = '!@#$%^&*()_+[]{}|;:,.<>?';
    const todosCaracteres = mayusculas + minusculas + numeros + simbolos;

    let resultado = '';

    for (let i = 0; i < longitud; i++) {
        const indice = Math.floor(Math.random() * todosCaracteres.length);
        resultado += todosCaracteres[indice];
    }

    return resultado;
}
