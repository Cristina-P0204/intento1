function calcular() {
    let V = document.getElementById("voltaje").value;
    let R = document.getElementById("resistencia").value;

    if (V === "" || R === "") {
        document.getElementById("resultado").innerHTML =
            "Por favor ingresa todos los valores.";
        return;
    }

    let I = V / R;

    document.getElementById("resultado").innerHTML =
        "La corriente es: " + I + " A";
}