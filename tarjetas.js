function crearTarjetas() {
    let desde = parseInt(document.getElementById("txtDesde").value);
    let hasta = parseInt(document.getElementById("txtHasta").value);
    let salto = parseInt(document.getElementById("txtSalto").value);

    if (isNaN(desde)) desde = 1;
    if (isNaN(hasta)) hasta = 5;
    if (isNaN(salto) || salto <= 0) salto = 1;

    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas");

    for (let i = desde; i <= hasta; i += salto) {
        contenido = contenido + "<div class='item'>" + i + "</div>";
    }

    divTarjetas.innerHTML = contenido;
}