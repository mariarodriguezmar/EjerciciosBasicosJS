let peso = 80;
let altura = 1.75;
let resultadoImc = 0;

let mensaje = "";

//calculo IMC = peso / (altura**2)

resultadoImc = peso / (altura**2);


// imc < 18.5 : bajo peso
// imc 18.5 y 25 : peso normal
// imc 25 y 30 : sobre peso
// imc > 30 : obeso


if(resultadoImc <18.5){
    let caracteristica="BAJO PESO";
}else if(resultadoImc <25){
    let caracteristica="NORMAL";
}else if(resultadoImc <30){
    let caracteristica="SOBREPESO";
}else{
    let caracteristica="OBESIDAD";
}

console.log("su caracteristica es: "  +caracteristicas+ "su resultado IMC:" +resultadoImc);