
function reinicio() {
    location.reload();
}


const piezas = document.querySelectorAll('.pieza');
const cajas = document.querySelectorAll('.caja-soltar');
const mensaje = document.getElementById('mensaje');
const rompecabezas = document.getElementById('rompecabezas');


window.onload = function() {
    let nodes = Array.from(rompecabezas.children);
    for (let i = nodes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        rompecabezas.appendChild(nodes[j]);
        nodes.splice(j,1);
    }
};

piezas.forEach(pieza => {
    pieza.addEventListener('dragstart', dragStart);
});

cajas.forEach(caja => {
    caja.addEventListener('dragover', dragOver);
    caja.addEventListener('drop', drop);
});

let piezaArrastrada = null;

function dragStart(e) {
    piezaArrastrada = e.target;
}

function dragOver(e) {
    e.preventDefault();
}

function drop(e) {
    if (!e.target.hasChildNodes()) {
        e.target.appendChild(piezaArrastrada);
        piezaArrastrada.style.cursor = "default";
        comprobarGanador();
    }
}

// Comprobar si todas las piezas están en la posición correcta
function comprobarGanador() {
    let correcto = true;

    cajas.forEach(caja => {
        const posCaja = caja.getAttribute('data-pos');
        const pieza = caja.querySelector('.pieza');
        if (!pieza || pieza.getAttribute('data-pos') !== posCaja) {
            correcto = false;
        }
    });

    if (correcto) {
        mensaje.textContent = "🎉 ¡Ganaste! 🎉";
    } else {
        mensaje.textContent = "";
    }
}
