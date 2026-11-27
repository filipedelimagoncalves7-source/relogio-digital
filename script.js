
function atualizarRelogio() {
    let agora = new Date();

    let horas = agora.getHours();
    let minutos = agora.getMinutes();
    let segundos = agora.getSeconds();

    horas = String(horas).padStart(2, "0");
    minutos = String(minutos).padStart(2, "0");
    segundos = String(segundos).padStart(2, "0");

    document.getElementById("relogio").innerHTML =
        horas + ":" + minutos + ":" + segundos;
}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);
