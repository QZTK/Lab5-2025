
function funcionOculto() {
  document.getElementById("biografia").style.display = "block";
}


function procesoInputs() {
    // 1. Obtener todos los campos de entrada que tienen la clase "input-plain"
    const inputs = document.querySelectorAll('.input-plain');

    // 2. Usar forEach para iterar sobre cada campo de entrada
    inputs.forEach(input => {
        // a. Obtener el valor actual del input (SIN convertir a mayúsculas)
        const inputValue = input.value; // ¡Aquí está el cambio clave!

        // b. Obtener el valor del atributo 'data-target'
        const targetId = input.getAttribute('data-target');

        // c. Encontrar la celda de salida
        const outputCell = document.getElementById(targetId);

        // d. Si se encuentra la celda, asignar el valor original
        if (outputCell) {
            outputCell.innerHTML = inputValue;
        }
    });
}



function procesoRadio() {
    // 1. Obtener la NodeList de todos los botones de radio con el nombre "contactopref"
    const radioButtons = document.getElementsByName('contactopref');
    
    // 2. Iterar sobre la NodeList para procesar cada botón
    for (const radio of radioButtons) {
        
        // El valor que se mostrará en la tabla
        let status = '';

        // Comprobar si este botón específico está seleccionado
        if (radio.checked) {
            status = '✅ SI';
        } else {
            status = '❌ NO';
        }

        // 3. Obtener el ID de la celda de destino usando el atributo 'data-output'
        const targetId = radio.getAttribute('data-output');
        
        // 4. Encontrar la celda de destino
        const outRadio = document.getElementById(targetId);

        // 5. Asignar el estado a la celda de la tabla
        if (outRadio) {
            outRadio.innerHTML = status;
        }
    }
}

// Ejecuta la función 'procesoRadio' una vez que todo el HTML (el DOM) ha sido cargado.
document.addEventListener('DOMContentLoaded', procesoRadio);




// El nombre de la función ahora es 'procesoCheckbox'
function procesoCheckbox() {
    // 1. Obtener todos los checkboxes que tienen el nombre "suscripcion[]"
    // document.getElementsByName funciona bien para obtener la NodeList
    const checkboxes = document.getElementsByName('suscripcion[]');
    
    // 2. Iterar sobre la NodeList para procesar cada checkbox
    for (const checkbox of checkboxes) {
        
        let status = '';

        // Comprobar si este checkbox específico está seleccionado
        // La lógica es idéntica a la del radio: usar la propiedad .checked
        if (checkbox.checked) {
            status = '✅ SI';
        } else {
            status = '❌ NO';
        }

        // 3. Obtener el ID de la celda de destino usando el atributo 'data-output'
        const targetId = checkbox.getAttribute('data-output');
        
        // 4. Encontrar la celda de destino
        const outputCell = document.getElementById(targetId);

        // 5. Asignar el estado a la celda de la tabla
        if (outputCell) {
            outputCell.innerHTML = status;
        }
    }
}

// 6. Carga Inicial: Asegurar que el estado inicial se muestre al cargar la página
document.addEventListener('DOMContentLoaded', procesoCheckbox);


