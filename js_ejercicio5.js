const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const resultado = document.getElementById('resultado');

const btnSumar = document.getElementById('sumar');
const btnRestar = document.getElementById('restar');
const btnMultiplicar = document.getElementById('multiplicar');
const btnDividir = document.getElementById('dividir');


function obtenerNumeros() {
    const numero1 = num1.value.trim();
    const numero2 = num2.value.trim();

    if (numero1 === '' || numero2 === '') {
        alert('Por favor, ingrese ambos números.');
        return null;
    }

    return {
        numero1: Number(numero1),
        numero2: Number(numero2)
    };
}

btnSumar.addEventListener('click', () => {
    const numeros = obtenerNumeros();
    if (numeros) {
        const suma = numeros.numero1 + numeros.numero2;
        resultado.textContent = `Resultado: ${suma}`;
    }
});

btnRestar.addEventListener('click', () => {
    const numeros = obtenerNumeros();
    if (numeros) {
        const resta = numeros.numero1 - numeros.numero2;
        resultado.textContent = `Resultado: ${resta}`;
    }
});

btnMultiplicar.addEventListener('click', () => {
    const numeros = obtenerNumeros();
    if (numeros) {
        const multiplicacion = numeros.numero1 * numeros.numero2;
        resultado.textContent = `Resultado: ${multiplicacion}`;
    }
});

btnDividir.addEventListener('click', () => {
    const numeros = obtenerNumeros();
    if (numeros) {
        if (numeros.numero2 === 0) {
            alert('Error: División por cero no permitida.');
            return;
        }
        const division = numeros.numero1 / numeros.numero2;
        resultado.textContent = `Resultado: ${division}`;
    }
});