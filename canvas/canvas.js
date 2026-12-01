const canvas = document.getElementById("miCanvas");

const ctx = canvas.getContext("2d");

// Pintar el fondo
ctx.fillStyle = "#0b2e8dc7";

ctx.fillRect(0, 0, 1880, 1000);

for (let i=0; i<12; i++) {
    
    let y=40 + i * 100;

    dibujarCirculo(100, y, 18*(i/6), "#8b5cf6");
}

function dibujarCirculo(x, y, radio, color) {

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        radio,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = color;

    ctx.fill();
}

// Utilizamos la función

dibujarCirculo(100, 120, 30, "#8b5cf6");

