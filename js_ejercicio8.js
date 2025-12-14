const textarea = document.getElementById("texto");
const spanPalabras = document.getElementById("palabras");
const spanCaracteres = document.getElementById("caracteres");

function contar() {
    const texto = textarea.value;

    const palabras = texto
        .trim()
        .split(/\s+/)
        .filter(p => p.length > 0);

    const totalPalabras = texto.trim() === "" ? 0 : palabras.length;

    const totalCaracteres = texto.replace(/\s/g, "").length;

    spanPalabras.textContent = totalPalabras;
    spanCaracteres.textContent = totalCaracteres;
}

textarea.addEventListener("input", contar);


contar();

