
const contenedorQR = document.getElementById('contenedorQR');
const formulario = document.getElementById('formulario');

const QR = new QRCode(contenedorQR);
function capture(){
    var catura=document.getElementById(usuario,apellido, numero,direccion).value 
}
formulario.addEventListener('submit', (e) => {
	e.preventDefault();
	QR.makeCode(formulario.usuario,apellido,numero,direccion.value);
});
