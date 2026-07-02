<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Formulario de contacto</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>

<!-- usamos main y section con html5, evitamos usos de div-->

<main> 
    <h1>Contacto</h1>

    <form id="formulario">

        <!-- datos personales para formulario -->
<!--con input type html5 valida automaticamente email y fecha. 
Con required obligamos a rellenar-->
        <section>
            <h2>Datos personales</h2>

            <label for="nombre">Nombre:</label>
            <input type="text" id="nombre" required>

            <label for="email">Correo:</label>
            <input type="email" id="email" required> 

            <label for="fecha">Fecha de contacto:</label>
            <input type="date" id="fecha">
        </section>

        <!-- preferencias de contacto -->
        <section>
            <h2>Preferencia de contacto</h2>

            <label>
                <input type="radio" name="contacto" value="Correo" checked>
                Correo
            </label>

            <label>
                <input type="radio" name="contacto" value="Telefono">
                Telefono
            </label>

            <label>
                <input type="radio" name="contacto" value="WhatsApp">
                WhatsApp
            </label>
        </section>

        <!-- consulta -->
        <section>
            <h2>Consulta</h2>

            <label for="tema">Tema:</label>
            <select id="tema">
                <option>Consulta tecnica</option>
                <option>Soporte</option>
                <option>Sugerencia</option>
            </select>

            <label for="mensaje">Mensaje:</label>
            <textarea id="mensaje"></textarea>
        </section>

        <button type="submit">Enviar</button>

    </form>

    <div id="resultado"></div>

</main>

<script src="script.js"></script>
</body>
</html>