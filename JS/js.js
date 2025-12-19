let calcular = document.getElementsByTagName('button')[0]; //RE IMPORTANTE EL [0]!!!! PORQUE SI NO LO PONGO NO ME TOMA EL BOTON, O NO SÉ QUE PASA PERO NO FUNCIONA SIN ESO, debe ser xq es como un class

calcular.addEventListener('click', calculo);

function calculo() {
    let alturaInput = document.getElementById('altura');
    let pesoInput = document.getElementById('peso');
    let resultado = document.getElementById('resultado');

    if (alturaInput.value == "") {
        alturaInput.style.border = "1px solid red";
        alturaInput.style.boxShadow = "3px 3px 3px red";
    } else {
        alturaInput.style.border = "";
    }

    if (pesoInput.value == "") {
        pesoInput.style.border = "1px solid red";
        pesoInput.style.boxShadow = "3px 3px 3px red";
    } else {
        pesoInput.style.border = "";
    }


    if ((alturaInput.value !== "") && (pesoInput.value !== "")) {
        let calculoAltura;
        let operacion;

        calculoAltura = (parseFloat(alturaInput.value) * parseFloat(alturaInput.value));

        operacion = parseFloat(parseInt(pesoInput.value) / calculoAltura);

        if (operacion < 18.50) {
            resultado.value = "Bajo peso";
        } else if ((operacion >= 18.50) && (operacion < 24.90)) {
            resultado.value = "Peso normal";
        } else if ((operacion >= 25.00) && (operacion < 29.90)) {
            resultado.value = "Sobrepeso";
        } else if ((operacion >= 30.00) && (operacion < 34.90)) {
            resultado.value = "Obesidad clase I";
        } else if ((operacion >= 35.00) && (operacion < 39.90)) {
            resultado.value = "Obesidad clase II";
        } else if ((operacion >= 40.00)) {
            resultado.value = "Obesidad clase III";
        }
    }

    let limpiar = document.getElementsByTagName('button')[1]; //para poder tomar al otro boton
    limpiar.addEventListener('click', ()=>{
        resultado.value = "";
        alturaInput.value = "";
        pesoInput.value = "";
        pesoInput.style.border = "";
        alturaInput.style.border = "";
    })

}
