const fecha = document.getElementById("fecha");
const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");

// Mostrar fecha actual
const hoy = new Date();
fecha.textContent = `Fecha: ${hoy.getDate()}/${hoy.getMonth()+1}/${hoy.getFullYear()}`;

// Agregar actividades
formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const texto = document.getElementById("actividad").value;
    const hora = document.getElementById("hora").value;

    const item = document.createElement("li");
    item.textContent = `${texto} - ${hora}`;

    // Marcar como completada
    item.addEventListener("click", function() {
        item.classList.toggle("completada");
    });

    lista.appendChild(item);
    formulario.reset();
});



