let rankingActual = [
    { nombre: "Ana", puntos: 120 },
    { nombre: "Luis", puntos: 95 },
    { nombre: "Carlos", puntos: 80 }
];

let rankingAyer = [];

function mostrarRanking() {
    const actual = document.getElementById("rankingActual");
    const ayer = document.getElementById("rankingAyer");

    actual.innerHTML = "";
    ayer.innerHTML = "";

    rankingActual.sort((a, b) => b.puntos - a.puntos);

    rankingActual.forEach((user, index) => {
        actual.innerHTML += `<li>${index + 1}. ${user.nombre} - ${user.puntos} pts</li>`;
    });

    if (rankingAyer.length === 0) {
        ayer.innerHTML = "<li>No hay datos todavía</li>";
    } else {
        rankingAyer.forEach((user, index) => {
            ayer.innerHTML += `<li>${index + 1}. ${user.nombre} - ${user.puntos} pts</li>`;
        });
    }
}

function pasarDia() {
    rankingAyer = JSON.parse(JSON.stringify(rankingActual));

    rankingActual = rankingActual.map(user => ({
        nombre: user.nombre,
        puntos: Math.floor(Math.random() * 150)
    }));

    mostrarRanking();
}

mostrarRanking();