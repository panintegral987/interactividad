let a = 1;
let b = 2;
let c = a + b;

console.log(c);
function saludar(nombre="Mundo") {
    alert("Hola " + nombre);
}
saludar("Juan Carlos como estas chupapijas");

function sumar(a, b) {
    const resultado = a + b;
    alert("El resultado de la suma es: " + resultado);
}
sumar(5, 10);   
sumar(20, 30);

function restar(a, b) {
    const resultado = a - b;
    alert("El resultado de la resta es: " + resultado);
}
restar(10, 5);   
restar(30, 20);

function changeColor() {
    const r = Math.random() * 255;
    const g = Math.random() * 255;
    const b = Math.random() * 255;
    document.body.style.backgroundColor = "rgb(" + r + ", " + g + ", " + b + ")";
}
changeColor();
document.addEventListener("click", changeColor);
