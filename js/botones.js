let boton1 = document.getElementById("btn1");
let boton2 = document.getElementById("btn2");
let boton3 = document.getElementById("btn3");
let title = document.querySelector("h1");

boton1.addEventListener("click", function() {
    title.innerText = "botón 1";
    bgColor("blue");
});
boton2.addEventListener("click", function() {
    title.innerText = "botón 2";
    bgColor("red");
});
boton3.addEventListener("click", function() {
    title.innerText = "botón 3";
    bgColor("green");
});
boton2.addEventListener("mouseenter", mouseEnter) {
boton2.addEventListener("mouseleave", mouseLeave) {
function mouseEnter() {    
    bgColor("red");
}
function mouseLeave() {    
    bgColor("white");
}
function bgColor(color) {
    document.body.style.backgroundColor = color;
}