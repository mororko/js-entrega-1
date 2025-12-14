const inputTarea = document.getElementById('nuevaTarea');
const btnAgregar = document.getElementById('btnAgregar');
const listaTareas = document.getElementById('listaTareas');
const btnLimpiar = document.getElementById('btnLimpiar');

let tareas = JSON.parse(localStorage.getItem('tareas')) || [];

function guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

function renderizarTareas() {
    listaTareas.innerHTML = '';

    tareas.forEach((tarea, index) => {
        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tarea.completada;

        const texto = document.createElement('span');
        texto.textContent = tarea.texto;
        
        if (tarea.completada) {
            texto.style.textDecoration = 'line-through';
        }

        checkbox.addEventListener('change', () => {
            tareas[index].completada = checkbox.checked;
            guardarTareas();
            renderizarTareas();
        });

        li.appendChild(checkbox);
        li.appendChild(texto);
        listaTareas.appendChild(li);

    });
}


btnAgregar.addEventListener('click', () => {
    const textoTarea = inputTarea.value.trim();

    if (textoTarea) {
        tareas.push({ texto: textoTarea, completada: false });
        guardarTareas();
        renderizarTareas();
        inputTarea.value = '';
    }
});

btnLimpiar.addEventListener('click', () => {
    tareas = tareas.filter(tarea => !tarea.completada);
    guardarTareas();
    renderizarTareas();
});

renderizarTareas();