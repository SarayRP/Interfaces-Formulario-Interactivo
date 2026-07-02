document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("formulario").addEventListener("submit", function(e) {
        e.preventDefault();
        // acceso al formulario directamente
        let formulario = e.target; 

        // campos del formulario
        let nombreInput = document.getElementById("nombre");
        let emailInput = document.getElementById("email");
        let fechaInput = document.getElementById("fecha");
        let temaSelect = document.getElementById("tema");
        let mensajeTextarea = document.getElementById("mensaje");
        let contactoRadios = document.getElementsByName("contacto");

        let nombre = nombreInput.value.trim();
        let email = emailInput.value.trim();
        let fecha = fechaInput.value;
        let tema = temaSelect.value;
        let mensaje = mensajeTextarea.value.trim();

        // obtener radio seleccionado
        let contacto = Array.from(contactoRadios).find(r => r.checked)?.value || "";

        let valido = true;

        // limpiar errores
        nombreInput.classList.remove("error");
        emailInput.classList.remove("error");

        // validar nombre (solo letras y espacios)
        let regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
        if (nombre === "" || !regexNombre.test(nombre)) {
            nombreInput.classList.add("error");
            valido = false;
        }

        // validar email
        if (email === "" || !email.includes("@")) {
            emailInput.classList.add("error");
            valido = false;
        }

        //resalta si hay error en algun campo
        if (!valido) {
            alert("Revisa los datos introducidos");
            return;
        }

        // mostrar resultado completo
        document.getElementById("resultado").innerHTML = `
            <h3>Resumen del formulario</h3>
            <p><b>Nombre:</b> ${nombre}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Fecha de contacto:</b> ${fecha || "No indicada"}</p>
            <p><b>Preferencia de contacto:</b> ${contacto}</p>
            <p><b>Tema:</b> ${tema}</p>
            <p><b>Mensaje:</b> ${mensaje || "No ingresado"}</p>
        `;

        // mostrar el contenedor de resultado
        document.getElementById("resultado").style.display = "block";

        // limpiar formulario  tras enviar
        formulario.reset();
    });

});