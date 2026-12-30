const inicioNavidad = Date.UTC(2026, 11, 29, 5, 0, 0);

const inicioFebrero = Date.UTC(2027, 0, 1, 5, 0, 0);

const finalFebrero = Date.UTC(2027, 2, 1, 5, 0, 0);


const etapaNavidad = document.getElementById("etapa-navidad");
const etapaFebrero = document.getElementById("etapa-febrero");
const etapaFinal = document.getElementById("etapa-final");

const lucesContenedor = document.getElementById("luces");

const regalosNavidad = document.getElementById("regalos");
const regalosFebrero = document.getElementById("regalos-febrero");


const cielo = document.getElementById("estrellas-fondo");

for (let i = 0; i < 100; i++) {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella-fondo");

    estrella.style.left = Math.random() * 100 + "%";
    estrella.style.top = Math.random() * 100 + "%";

    estrella.style.animationDelay = Math.random() * 3 + "s";

    cielo.appendChild(estrella);
}


const posicionesLuces = [
    [50, 8], [43, 17], [57, 19], [50, 27],
    [35, 30], [65, 31], [45, 37], [56, 40],
    [27, 46], [40, 48], [60, 48], [73, 47],
    [34, 55], [49, 55], [65, 57], [43, 64],
    [57, 65], [20, 68], [35, 72], [50, 72],
    [66, 72], [80, 68], [28, 80], [42, 82],
    [58, 82], [72, 80], [37, 91], [63, 91]
];

const luces = [];

posicionesLuces.forEach((posicion, indice) => {

    const luz = document.createElement("div");

    luz.classList.add("luz");

    luz.style.left = posicion[0] + "%";
    luz.style.top = posicion[1] + "%";

    luz.dataset.numero = indice;

    lucesContenedor.appendChild(luz);

    luces.push(luz);
});


const regalos = [];

for (let i = 0; i < 28; i++) {

    const regalo = document.createElement("div");

    regalo.classList.add("regalo");

    regalosNavidad.appendChild(regalo);

    const regaloFebrero = document.createElement("div");

    regaloFebrero.classList.add("regalo");

    regalosFebrero.appendChild(regaloFebrero);

    regalos.push(regaloFebrero);
}


function actualizarContador(fechaObjetivo, prefijo) {

    const ahora = Date.now();

    let diferencia = fechaObjetivo - ahora;

    if (diferencia < 0) {
        diferencia = 0;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    document.getElementById(prefijo + "dias").textContent =
        String(dias).padStart(2, "0");

    document.getElementById(prefijo + "horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById(prefijo + "minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById(prefijo + "segundos").textContent =
        String(segundos).padStart(2, "0");
}


function actualizarLuces(ahora) {

    let progreso = (ahora - inicioNavidad) /
                   (inicioFebrero - inicioNavidad);

    progreso = Math.max(0, Math.min(1, progreso));

    const lucesApagadas = Math.floor(progreso * 28);

    luces.forEach((luz, indice) => {

        if (indice < lucesApagadas) {
            luz.classList.add("apagada");
        } else {
            luz.classList.remove("apagada");
        }

    });
}


function actualizarRegalos(ahora) {

    let progreso = (ahora - inicioFebrero) /
                   (finalFebrero - inicioFebrero);

    progreso = Math.max(0, Math.min(1, progreso));

    const regalosVisibles = Math.floor(progreso * 28);

    regalos.forEach((regalo, indice) => {

        if (indice < regalosVisibles) {
            regalo.classList.add("visible");
        } else {
            regalo.classList.remove("visible");
        }

    });
}


function actualizarExperiencia() {

    const ahora = Date.now();

    if (ahora < inicioFebrero) {

        etapaNavidad.hidden = false;
        etapaFebrero.hidden = true;
        etapaFinal.hidden = true;

        actualizarContador(inicioFebrero, "");
        actualizarLuces(ahora);

    } else if (ahora < finalFebrero) {

        etapaNavidad.hidden = true;
        etapaFebrero.hidden = false;
        etapaFinal.hidden = true;

        actualizarContador(finalFebrero, "-febrero");
        actualizarRegalos(ahora);

    } else {

        etapaNavidad.hidden = true;
        etapaFebrero.hidden = true;
        etapaFinal.hidden = false;

    }

}


actualizarExperiencia();

setInterval(actualizarExperiencia, 1000);