document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener referencias a los elementos del DOM
    const tareaInput = document.getElementById('tareaInput');
    const agregarBtn = document.getElementById('agregarBtn');
    const listaTareas = document.getElementById('listaTareas');

    // 2. Función principal para agregar una nueva tarea
    function agregarTarea() {
        const tareaTexto = tareaInput.value.trim();

        if (tareaTexto === "") {
            // No agregar tareas vacías
            alert("Por favor, escribe una tarea.");
            return;
        }

        // Crear los elementos de la nueva tarea
        
        // <div class="tarea-item">
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('tarea-item');

        // <span>El texto de la tarea</span>
        const textoSpan = document.createElement('span');
        textoSpan.textContent = tareaTexto;

        // <button class="eliminar-btn">X</button>
        const botonEliminar = document.createElement('button');
        botonEliminar.classList.add('eliminar-btn');
        botonEliminar.textContent = 'X';

        // Añadir el listener para eliminar la tarea
        botonEliminar.addEventListener('click', function() {
            // Eliminar el div padre que contiene la tarea
            itemDiv.remove(); 
        });

        // Ensamblar la tarea: <div> <span>Texto</span> <button>X</button> </div>
        itemDiv.appendChild(textoSpan);
        itemDiv.appendChild(botonEliminar);

        // Añadir la nueva tarea al contenedor principal de la lista
        listaTareas.appendChild(itemDiv);

        // Limpiar el campo de texto después de agregar
        tareaInput.value = '';
        tareaInput.focus(); // Volver a enfocar el input
    }

    // 3. Asignar eventos
    
    // Al hacer clic en el botón "Agregar"
    agregarBtn.addEventListener('click', agregarTarea);

    // Al presionar 'Enter' en el campo de texto
    tareaInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            agregarTarea();
        }
    });
});