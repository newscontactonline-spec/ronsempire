let suma = 0;
actualizeazaSuma();
function actualizeazaSuma() {
    document.getElementById("suma").innerHTML = "Balance: " + suma + " RON";
}
function startJocCuSticle() {
    const imagine = Math.floor(Math.random() * 2);
    const buton = document.getElementById("start_JocCuSticle");
    const careu = document.getElementById("jocCuSticle");
    const sticla = document.createElement("img");
    const maxX = careu.clientWidth - 25;
    const maxY = careu.clientHeight - 70;
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    sticla.style.left = x + "px";
    sticla.style.top = y + "px";
    sticla.classList.add("sticla");
    sticla.src = "imagini/" + imagine + ".png";
    sticla.onclick = function() {
        suma+=0.5;
        careu.removeChild(sticla);
        actualizeazaSuma();
    };
    careu.appendChild(sticla);
}