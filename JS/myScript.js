document.getElementById("btnGuardar").addEventListener("click", agregarDinero);
document.getElementById("btnRetirar").addEventListener("click", retirarDinero);

function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem("movimientos")) || [];
}

function guardarMovimientos(lista) {
    localStorage.setItem("movimientos", JSON.stringify(lista));
}

function mostrarMovimientos() {
    const lista = document.getElementById("listaMovimientos");
    const movimientos = obtenerMovimientos();

    let tabla = `
        <table border="1" style="border-collapse: collapse; width: 100%;">
            <tr style="background:#ddd;">
                <th>Tipo</th>
                <th>Cantidad</th>
            </tr>
    `;

    movimientos.forEach(m => {
        tabla += `
        <tr>
            <td>${m.tipo}</td>
            <td>$${m.cantidad}</td>
        </tr>
        `;
    });

    tabla += "</table>";
    lista.innerHTML = tabla;

    mostrarSaldo();
}

function mostrarSaldo() {
    const movimientos = obtenerMovimientos();
    let total = 0;

    movimientos.forEach(m => {
        if (m.tipo === "Ahorro") total += m.cantidad;
        else if (m.tipo === "Retiro") total -= m.cantidad;
    });

    document.getElementById("saldoTotal").innerText = "$" + total;
}

function agregarDinero() {
    const cantidad = parseInt(document.getElementById("cantidadAgregar").value);

    let movimientos = obtenerMovimientos();
    movimientos.push({ tipo: "Ahorro", cantidad });
    guardarMovimientos(movimientos);

    mostrarMovimientos();
}

function retirarDinero() {
    const cantidad = parseInt(document.getElementById("cantidadRetirar").value);

    if (!cantidad || cantidad <= 0) {
        alert("Ingresa una cantidad valida");
        return;
    }

    const movimientos = obtenerMovimientos();
    let total = 0;

    movimientos.forEach(m => {
        if (m.tipo === "Ahorro") total += m.cantidad;
        else if (m.tipo === "Retiro") total -= m.cantidad;
    });

    if (cantidad > total) {
        alert("No tienes money apa");
        return;
    }

    movimientos.push({ tipo: "Retiro", cantidad });
    guardarMovimientos(movimientos);

    document.getElementById("cantidadRetirar").value = "";
    mostrarMovimientos();
}

document.addEventListener("DOMContentLoaded", mostrarMovimientos);
