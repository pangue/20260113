$(document).ready(function() {
    $('#loginForm').on('submit', function(e) {
        e.preventDefault(); // Evita que se recargue la página

        let isValid = true;
        const user = $('#userInput').val().trim();
        const pass = $('#passInput').val().trim();

        // Validar Usuario
        if (user === "") {
            $('#userError').text("Por favor, ingresa tu usuario.").fadeIn();
            $('#userInput').addClass('is-invalid');
            isValid = false;
        } else {
            $('#userError').fadeOut();
            $('#userInput').removeClass('is-invalid').addClass('is-valid');
        }

        // Validar Contraseña
        if (pass === "") {
            $('#passError').text("La contraseña es obligatoria.").fadeIn();
            $('#passInput').addClass('is-invalid');
            isValid = false;
        } else {
            $('#passError').fadeOut();
            $('#passInput').removeClass('is-invalid').addClass('is-valid');
        }

        // Si todo está correcto
        if (isValid) {
            alert("Validación exitosa. Conectando al administrador de servicios...");
            // Aquí iría tu llamada AJAX para el login real
        }
    });

    // Limpiar errores mientras el usuario escribe
    $('input').on('input', function() {
        $(this).removeClass('is-invalid');
        $(this).nextAll('.error-msg').fadeOut();
    });
});