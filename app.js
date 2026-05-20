const qrInput = document.getElementById('qr-input');
const qrBtn = document.getElementById('qr-btn');
const qrContainer = document.getElementById('qrcode');

qrBtn.addEventListener('click', generarCodigoQR);
qrInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generarCodigoQR();
    }
});

function generarCodigoQR() {
    const textoUsuario = qrInput.value.trim();

   
    if (textoUsuario === "") {
        qrInput.classList.add('is-invalid'); 
        alert("Por favor, ingresá un enlace o texto válido.");
        return;
    }

    
    qrInput.classList.remove('is-invalid');

   
    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: textoUsuario,
        width: 300,      
        height: 300,     
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H 
    });
}