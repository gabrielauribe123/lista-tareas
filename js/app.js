
// Seleccionar los elementos del HTML
const inputTarea = document.querySelector("#inputTarea");
const btnAgregar = document.querySelector("#btnAgregar");
const listaTareas = document.querySelector("#listaTareas");
const mensajeError = document.querySelector("#mensajeError");
const contadores = document.querySelector("#contadores");
const barraProgreso = document.querySelector("#barraProgreso");
const porcentaje = document.querySelector("#porcentaje");
const mensajeVacio = document.querySelector("#mensajeVacio");

// Función para agregar una tarea
function agregarTarea() {

    const texto = inputTarea.value.trim();

    // Verificar que no esté vacío
    if (texto === "") {
        mensajeError.textContent = "Por favor, escribe una tarea.";
        return;
    }

    mensajeError.textContent = "";

    // Crear el elemento de la tarea
    const tarea = document.createElement("li");

    // Crear el texto
    const textoTarea = document.createElement("span");
    textoTarea.textContent = texto;
    textoTarea.classList.add("texto-tarea");

    // Crear el botón completar
    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = "Completar";
    btnCompletar.classList.add("btn-completar");

    // Crear el botón eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btn-eliminar");

    // Agregar los elementos a la tarea
    tarea.append(textoTarea);
    tarea.append(btnCompletar);
    tarea.append(btnEliminar);

    // Agregar la tarea a la lista
    listaTareas.append(tarea);

    // Limpiar el campo de texto
    inputTarea.value = "";

    // Actualizar los contadores
    actualizarProgreso();
}

// Evento para el botón Agregar
btnAgregar.addEventListener("click", agregarTarea);

// Evento para agregar con la tecla Enter
inputTarea.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        agregarTarea();
    }

});

// Delegación de eventos para Completar y Eliminar
listaTareas.addEventListener("click", function(event) {

    const boton = event.target;

    const tarea = boton.closest("li");

    if (!tarea) {
        return;
    }

    // Completar una tarea
    if (boton.classList.contains("btn-completar")) {

        tarea.classList.add("completada");

        boton.disabled = true;

    }

    // Eliminar una tarea
    if (boton.classList.contains("btn-eliminar")) {

        tarea.remove();

    }

    // Actualizar el progreso
    actualizarProgreso();

});

// Función para actualizar los contadores y el progreso
function actualizarProgreso() {

    const total = listaTareas.children.length;

    const completadas = listaTareas.querySelectorAll(".completada").length;

    const pendientes = total - completadas;

    // Calcular el porcentaje
    let resultado = 0;

    if (total > 0) {
        resultado = Math.round((completadas / total) * 100);
    }

    // Mostrar los contadores
    contadores.textContent =
        "Total: " + total +
        " | Completadas: " + completadas +
        " | Pendientes: " + pendientes;

    // Actualizar la barra de progreso
    barraProgreso.style.width = resultado + "%";

    // Mostrar el porcentaje
    porcentaje.textContent = resultado + " % completado";

    // Mostrar mensaje cuando no hay tareas
    if (total === 0) {
        mensajeVacio.style.display = "block";
    } else {
        mensajeVacio.style.display = "none";
    }

}

// Actualizar la aplicación al iniciar
actualizarProgreso();
