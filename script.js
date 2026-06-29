function calcular() {
    let n1 = parseFloat(document.getElementById("txtn1").value);
    let resultado = (n1 * 9 / 5) + 32;

    document.getElementById("resultado").innerHTML = `${resultado} °F`;
}